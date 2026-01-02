sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/ui/export/Spreadsheet",
    "sap/ui/core/BusyIndicator",
    "sap/m/MessageToast",
    "sap/m/PDFViewer",
], (Controller, Fragment, Spreadsheet, BusyIndicator, MessageToast, PDFViewer) => {
    "use strict";
    var ind_conecta_json_sap = 1;
    return Controller.extend("nsnew.uisemtick.controller.Vista_Reporte_Horas", {
        varFiltroest: "*",
        varFiltrotip: "*",
        varidticket: "",
        varidobjeto: [],
        onInit() {
            var oModel = this.getView().getModel("myParam");
            this.getView().setModel(oModel);
            //this.obtenerTablas();nsnew.uisemtick.controller.View1
            this._pdfViewer = new PDFViewer({
                isTrustedSource: true
            });
            this.getView().addDependent(this._pdfViewer)
            this.getRouter().getRoute("Vista_Reporte_Horas").attachMatched(this._onRouteMatched, this);
        },
        getRouter: function () { return sap.ui.core.UIComponent.getRouterFor(this); },
        f_logout: function () {
            window.location.replace('./logout');
        },
        _onRouteMatched: function () {
            /* this.obtenerTablas();
            this.onGOTOTAL(); */
            console.log("OK ROUTER")
            this.onGOTOTAL();
        },
        f_imgPreSubida: async function () {
            var oModel = this.getView().getModel("myParam");
            const oFileUploader = this.getView().byId("txt_Imagenes");
            var imgFile = oFileUploader.oFileUpload.files[0];
            var binary;
            if (imgFile) {
                var reader = new FileReader();
                reader.onload = function (readerEvt) {
                    var binaryString = readerEvt.target.result;
                    binary = btoa(binaryString);
                    console.log("binary", binary);
                    //this.getView().byId("idImagenPrevio").setSrc("data:application/pdf;base64," + binary);
                    //this.getView().byId("btn_upImagen").setEnabled(true);
                    //let v_estado = this.getView().byId("chk_estadoImg").getSelected();            
                    var fileImg = {
                        FILE_IMG_NOMBRE: imgFile.name,
                        FILE_IMG_TIPO: imgFile.type,
                        FILE_IMG_BINARIO: binary,
                        ESTADO: "",
                    }
                    console.log("fileImg", fileImg)
                    //this.getView().byId("chk_estadoImg").setEnabled(true);
                    oModel.setProperty("/imgPreSubida", fileImg)
                }.bind(this);
                reader.readAsBinaryString(imgFile);
            } else {
                MessageToast.show("Seleccione un imagen.");
                /* this.getView().byId("idImagenPrevio").setSrc('');
                this.getView().byId("btn_upImagen").setEnabled(false); */
            }
        },
        onBeforeRendering: function () {
            console.log("onbeforerendering");
            var oModel = this.getView().getModel("myParam");
            var v_nombre_usuario = "";

            $.ajax({
                type: "GET",
                async: false,
                url: "/RcomTicketsWebQAS/getTicketDB.php",
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'ContentType': 'application/json',
                    'X-CSRF-Token': 'Fetch'
                },
                success: function (result, textStatus, response) {
                    //console.log('result'); console.log(result);
                    //console.log('textStatus'); console.log(textStatus);
                    //console.log('response'); console.log(response);
                    //console.log('result onBeforeRendering'); console.log(result);
                    var v_token = response.getResponseHeader('X-CSRF-Token');
                    //console.log('v_token', v_token);

                    var oModel = this.getView().getModel("myParam");
                    oModel.setProperty("/T_CLI", JSON.parse(result).T_CLI);
                    oModel.setProperty("/T_MOD", JSON.parse(result).T_MOD);
                    oModel.setProperty("/T_SEV", JSON.parse(result).T_SEV);
                    oModel.setProperty("/T_TIP", (JSON.parse(result).T_TIP));
                    oModel.setProperty("/T_TIPF", (JSON.parse(result).T_TIP).concat({ TIPO: "TODOS", DESC_TIP: "TODOS" }));
                    oModel.setProperty("/T_EST", JSON.parse(result).T_EST);
                    oModel.setProperty("/T_EST_AUT", JSON.parse(result).T_EST_AUT);
                    oModel.setProperty("/T_USR", JSON.parse(result).T_USR);
                    console.log(JSON.parse(result))

                    var v_usuarioACC = JSON.parse(result).USR_ACC
                    oModel.setProperty("/token", v_token);
                    oModel.setProperty("/usuarioACC", v_usuarioACC);
                    console.log(v_usuarioACC)
                    /* if (v_usuarioACC == "CON") {
                        this.byId("idNuevo").setVisible(false);
                    } else {
                        this.byId("idNuevo").setVisible(true);
                    } */

                    

                    /* if(v_usuarioACC=="CLI"){
                        this.byId("idTablaUser").getColumns()[13].setVisible(false)
                        this.byId("idTablaUser").getColumns()[2].setVisible(false)
                        this.byId("idTablaUser").getColumns()[9].setVisible(false)
                        this.byId("idTablaUser").getColumns()[11].setVisible(false)
                    }else{
                        this.byId("idTablaUser").getColumns()[13].setVisible(true)
                        this.byId("idTablaUser").getColumns()[2].setVisible(true)
                        this.byId("idTablaUser").getColumns()[9].setVisible(true)
                        this.byId("idTablaUser").getColumns()[11].setVisible(true)
                    }  */

                    oModel.setProperty("/v_nombre_usuario", v_nombre_usuario);
                }.bind(this),
                error: function (error) {
                    console.log(error);
                    console.log("Seteando mandante por defecto");
                    oModel.setProperty("/token", "E");
                    oModel.setProperty("/usuarioACC", "ADM");
                    oModel.setProperty("/v_nombre_usuario", "E");
                }.bind(this),
            });

            $.ajax({
                type: "GET",
                async: false,
                url: "/RcomTicketsWebQAS/getUser.php",
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'ContentType': 'application/json',
                    'X-CSRF-Token': 'Fetch'
                },
                success: function (result, textStatus, response) {
                    //console.log('result'); console.log(result);
                    //console.log('textStatus'); console.log(textStatus);
                    //console.log('response'); console.log(response);
                    //console.log('result onBeforeRendering'); console.log(result);
                    var v_token = response.getResponseHeader('X-CSRF-Token');
                    //console.log('v_token', v_token);
                    oModel.setProperty("/token", v_token);
                    oModel.setProperty("/usuario", result);
                    oModel.setProperty("/v_nombre_usuario", v_nombre_usuario);
                    this.onGOTOTAL();
                }.bind(this),
                error: function (error) {
                    console.log(error);
                    console.log("Seteando mandante por defecto");
                    oModel.setProperty("/token", "E");
                    oModel.setProperty("/usuario", "E");
                    oModel.setProperty("/v_nombre_usuario", "E");
                }.bind(this),
            });
        },

        onAfterRendering: function () {

            var oModel = this.getView().getModel("myParam");
            var v_usuarioACC = oModel.getProperty("/usuarioACC");

            /* if (v_usuarioACC == "CLI") {
                this.byId("idmulticbo").setSelectedKeys(["CREA","ENAC","ESEN","REEN"]);
            } else if (v_usuarioACC == "CON") {
                this.byId("idmulticbo").setSelectedKeys(["ASIG","REPR","ESAP","ESPR"]);
            } else if (v_usuarioACC == "DSP") {
                this.byId("idmulticbo").setSelectedKeys(["CREA","ESQA","REQA"]);
            } else if (v_usuarioACC == "JSE") {
                this.byId("idmulticbo").setSelectedKeys(["CREA","ESQA","REQA"]);
            } */
        },

        obtenerTablas: function () {
            var url = "/odataent/odata2.svc/";
            var oModelMyParam = this.getView().getModel("myParam");
            var othis = this;
            var oModel = othis.getView().getModel("myParam");
            var test = oModel.getProperty("/T_CLI");
            console.log(test);
            $.ajax({
                type: "GET",
                url: "RcomTicketsWebQAS/getTicketDB.php?USR=admin" + "?$format=json",
                success: function (response) {
                    var oModel = this.getView().getModel("myParam");
                    oModel.setProperty("/T_CLI", JSON.parse(response).T_CLI);
                    oModel.setProperty("/T_MOD", JSON.parse(response).T_MOD);
                    oModel.setProperty("/T_SEV", JSON.parse(response).T_SEV);
                    oModel.setProperty("/T_TIP", (JSON.parse(response).T_TIP));
                    oModel.setProperty("/T_TIPF", (JSON.parse(response).T_TIP).concat({ TIPO: "TODOS", DESC_TIP: "TODOS" }));
                    oModel.setProperty("/T_EST", JSON.parse(response).T_EST);
                    oModel.setProperty("/T_EST_AUT", JSON.parse(response).T_EST_AUT);
                    oModel.setProperty("/T_USR", JSON.parse(response).T_USR);
                    console.log(JSON.parse(response))
                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                }.bind(this)
            });
        },
        onPressCreaUsuarios1: function (evt) {
            var model = this.getView().getModel("myParam");
            sap.ui.getCore().setModel(model);
            var dialog2 = new sap.m.Dialog({//gkmt
                title: 'Crear Ticket',
                icon: "sap-icon://lead",
                type: 'Message',
                draggable: true,
                resizable: true,
                contentWidth: "600px",
                content: [
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Número de ticket : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idNT",
                            placeholder: "Ingrese Número ...",
                            maxLength: 11,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Cliente : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.ComboBox({
                            id: "idCombocliente",
                            placeholder: "Seleccione cliente",
                            width: "70%",
                            items: {
                                path: "/listEmpresa",
                                template: new sap.ui.core.Item({
                                    key: "{RUC_EM}",
                                    text: "{RUC_EM} - {DES_EM}"
                                })
                            }
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Módulo : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.ComboBox({
                            id: "idCombomodulo",
                            placeholder: "Seleccione módulo",
                            width: "70%",
                            items: {
                                path: "/listEmpresa",
                                template: new sap.ui.core.Item({
                                    key: "{RUC_EM}",
                                    text: "{RUC_EM} - {DES_EM}"
                                })
                            }
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Severidad : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.ComboBox({
                            id: "idComboseveridad",
                            placeholder: "Seleccione Severidad",
                            width: "70%",
                            items: {
                                path: "/listEmpresa",
                                template: new sap.ui.core.Item({
                                    key: "{RUC_EM}",
                                    text: "{RUC_EM} - {DES_EM}"
                                })
                            }
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Tipo de Ticket : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.ComboBox({
                            id: "idCombotipotick",
                            placeholder: "Seleccione tipo ticket",
                            width: "70%",
                            items: {
                                path: "/listEmpresa",
                                template: new sap.ui.core.Item({
                                    key: "{RUC_EM}",
                                    text: "{RUC_EM} - {DES_EM}"
                                })
                            }
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Estado : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.ComboBox({
                            id: "idComboestado",
                            placeholder: "Seleccione estado",
                            width: "70%",
                            items: {
                                path: "/listEmpresa",
                                template: new sap.ui.core.Item({
                                    key: "{RUC_EM}",
                                    text: "{RUC_EM} - {DES_EM}"
                                })
                            }
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Descripción : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "iddesc",
                            placeholder: "Ingrese Descripción ...",
                            maxLength: 11,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Fecha de solicitud : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "iddfec",
                            placeholder: "Ingrese fecha ",
                            maxLength: 100,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Usuario Responsable : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idUserr",
                            placeholder: "Ingrese fecha ",
                            maxLength: 100,
                            width: "70%",
                            editable: true
                        })
                        ]
                    }),
                    new sap.m.Toolbar({
                        height: "auto",
                        width: "100%",
                        content: [new sap.m.Label({
                            text: "Horas : ",
                            textAlign: "Right",
                            width: "30%"
                        }),
                        new sap.m.Input({
                            id: "idhor",
                            placeholder: "Ingrese hora ",
                            maxLength: 100,
                            width: "70%",
                            editable: true
                        })
                        ]
                    })

                ],
                beginButton: new sap.m.Button({
                    text: 'Guardar',
                    icon: "sap-icon://save",
                    press: function () {
                        var canContinue = true;
                        var inputs = [
                            sap.ui.getCore().byId("idDes"),
                            sap.ui.getCore().byId("idID")
                        ];
                        jQuery.each(inputs, function (i, input) {
                            if (!input.getValue()) {
                                input.setValueState("Error");
                                canContinue = false;
                            } else {
                                input.setValueState("None");
                            }
                        });
                        if (canContinue) {
                            dialog2.setBusy(true);
                            var llave = {};
                            var descripcion = sap.ui.getCore().byId("idDes").getValue();
                            var id = sap.ui.getCore().byId("idID").getValue();
                            llave.ID_CENTRO = id;
                            llave.DES_CENTRO = descripcion;
                            llave.RUC_EMP = sap.ui.getCore().byId("idComboEmpresaadm").getSelectedItem().getBindingContext().getObject().RUC_EM;

                            var url = "/odataent/odata2.svc/";
                            var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                            /*oModel.create("/T_CENTRO_COSTO_PRDs", llave, {*/
                            var oVectorJSON = JSON.stringify(llave);
                            var oHeaders = { 'X-CSRF-Token': this.token };
                            $.ajax(this.varTableURL + "/" + this.varTableT_CENTRO_COSTO, {
                                headers: oHeaders,
                                data: oVectorJSON,
                                type: "POST",
                                contentType: "application/json",
                                dataType: "json",
                                success: function (data) {
                                    dialog2.setBusy(false);
                                    dialog2.close();
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se registró con éxito",
                                        type: "Message",
                                        state: "Success",
                                        content: new sap.m.Text({
                                            text: "Se ingresó correctamente el centro de costo " + id + " - " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                this.obtenerTablas();
                                                dialogA.close();
                                            }.bind(this)
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)

                                    });
                                    dialogA.open();
                                }.bind(this),
                                error: function (data) {
                                    dialog2.setBusy(false);
                                    var dialogA = new sap.m.Dialog({
                                        title: "Se ha generado un error",
                                        type: "Message",
                                        state: "Error",
                                        content: new sap.m.Text({
                                            text: "No se registró el centro de costo " + id + " - " + descripcion + "."
                                        }),
                                        beginButton: new sap.m.Button({
                                            text: "OK",
                                            type: "Accept",
                                            press: function () {
                                                dialogA.close();
                                            }
                                        }),
                                        afterClose: function (response) {
                                            dialogA.destroy();
                                        }.bind(this)
                                    });
                                    dialogA.open();
                                }.bind(this)
                            });
                        } else {
                            var dialog = new sap.m.Dialog({
                                title: "Alerta",
                                type: "Message",
                                state: "Warning",
                                content: new sap.m.Text({
                                    text: "Se requiere ingresar todos los campos."

                                }),
                                beginButton: new sap.m.Button({
                                    text: "Aceptar",
                                    type: "Emphasized",
                                    press: function () {
                                        dialog.close();
                                        dialog.destroy();

                                    }
                                }),
                                afterClose: function () {
                                    dialog.destroy();
                                }
                            });
                            dialog.open();
                        }

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: 'Cancelar',
                    icon: "sap-icon://sys-cancel",
                    press: function () {
                        dialog2.close();
                    }.bind(this)
                }),
                afterClose: function () {
                    dialog2.destroy();
                }
            });
            dialog2.open();
        },
        onPressCreaUsuarios: function () {
            var oView = this.getView();
            var that = this;
            //var oCentroModel = new JSONModel({ OBJ_CO: "", DESC_OBJ_CO: "" });
            //oView.setModel(oCentroModel, "centroModel");
            if (!this.byId("dialogCrearTicket")) {
                Fragment.load({ id: oView.getId(), name: "nsnew.uisemtick.view.fragments.CrearTicket", controller: this }).then(function (oDialog) {
                    oView.addDependent(oDialog);
                    oDialog.setTitle(`Crear Ticket`);
                    oDialog.open();
                    that.dialog_data("crear", "test", "dialogCrearTicket");
                    this.getView().byId("idLblusr").setVisible(false);
                    this.getView().byId("iduser").setVisible(false);

                    this.getView().byId("idDtpFecIniEst").setVisible(false);
                    this.getView().byId("idDtpFecFinEst").setVisible(false);
                    this.getView().byId("idDtpFecIniEnt").setVisible(false);
                    this.getView().byId("idDtpFecFinEnt").setVisible(false);

                    this.getView().byId("idLbltxtDct1").setVisible(false);
                    this.getView().byId("idLbltxtDct2").setVisible(false);
                }.bind(this));
            } else {
                //oCentroModel.setData({ OBJ_CO: "", DESC_OBJ_CO: "" });
                this.byId("dialogCrearTicket").open();
            }
        },
        onPressExcelTickets: function () {
            var items = this.getView().getModel("myParam").getProperty("/LIST_TICKET");
            var objeto;
            var vector = [];
            var llave = {};
            for (var i = 0; i < items.length; i++) {
                llave = {};
                objeto = items[i];
                llave = objeto;
                vector.push(llave);
            }
            this.getView().getModel("myParam").setProperty('/tablaExcel', vector);
            this.onExportTickets();
        },
        onExportTickets: function () {
            var aCols, aProducts, oSettings, oSheet;
            aCols = this.createColumnConfigTicket();
            aProducts = this.getView().getModel("myParam").getProperty('/tablaExcel');
            oSettings = {
                workbook: { columns: aCols },
                dataSource: aProducts,
                fileName: "ReporteUsuarios.xlsx"
            };

            oSheet = new Spreadsheet(oSettings);
            oSheet.build()
                .then(function () {
                    this.getView().setBusy(false);
                    sap.m.MessageToast.show("Se realizó la exportación del reporte con éxito.");
                }.bind(this))
                .finally(function () {
                    this.getView().setBusy(false);
                    oSheet.destroy();
                }.bind(this));
        },
        createColumnConfigTicket: function () {
            var aCols = [];
            aCols.push({
                label: 'Nro de ticket',
                property: 'NRO_TICKET',
                type: 'string'
            });
            /* aCols.push({
                label: 'Código cliente',
                property: 'COD_CLI',
                type: 'string'
            }); */
            aCols.push({
                label: 'Módulo',
                property: 'MODULO',
                type: 'string'
            });
            aCols.push({
                label: 'Severidad',
                property: 'SEVERIDAD',
                type: 'string'
            });
            aCols.push({
                label: 'Tipo',
                property: 'TIPO',
                type: 'string'
            });
            /* aCols.push({
                label: 'Estado',
                property: 'ESTADO',
                type: 'string'
            }); */
            aCols.push({
                label: 'Descripción',
                property: 'DESC_TICKET',
                type: 'string'
            });
            /* aCols.push({
                label: 'Fecha de Solicitud',
                property: 'FEC_SOL',
                type: 'string'
            });
            aCols.push({
                label: 'Fecha Inicio Estimación',
                property: 'FEC_INI_EST',
                type: 'string'
            });
            aCols.push({
                label: 'Fecha Fin Estimación',
                property: 'FEC_FIN_EST',
                type: 'string'
            });
            aCols.push({
                label: 'Fecha Inicio Entrega',
                property: 'FEC_INI_ENT',
                type: 'string'
            });
            aCols.push({
                label: 'Fecha Fin Entrega',
                property: 'FEC_FIN_ENT',
                type: 'string'
            });
            aCols.push({
                label: 'Usuario Responsable',
                property: 'USR_RESP',
                type: 'string'
            }); */
            aCols.push({
                label: 'Horas Consumidas',
                property: 'HORASTOT',
                type: 'string'
            });
            /* aCols.push({
                label: 'Fecha real entrega',
                property: 'FEC_REA_ENT',
                type: 'string'
            });
            aCols.push({
                label: 'Fecha real estimación',
                property: 'FEC_REA_EST',
                type: 'string'
            }); */
            return aCols;
        },
        onGO: function () {
            var url = "/odataent/odata2.svc/";
            var oModelMyParam = this.getView().getModel("myParam");
            var othis = this;
            var oModel = othis.getView().getModel("myParam");
            var test = oModel.getProperty("/LIST_TICKET");
            var varfiltrotp = "*";
            console.log(test);
            $.ajax({
                type: "GET",
                url: "RcomTicketsWebQAS/getTicket.php?ESTADO=" + this.varFiltroest.replace(/'/gi, "") + "&TIPO=" + varfiltrotp.replace(/'/gi, "") + "&USR=" + oModel.getProperty("/usuario") + "",
                success: function (response) {
                    var oModel = this.getView().getModel("myParam");
                    oModel.setProperty("/LIST_TICKET", JSON.parse(response));
                    oModel.setProperty("/LIST_TICKET_2", JSON.parse(response));
                    this.getView().setModel(oModel);
                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                }.bind(this)
            });
        },
        onGOTOTAL: function () {
            var url = "/odataent/odata2.svc/";
            var oModelMyParam = this.getView().getModel("myParam");
            var othis = this;
            var oModel = othis.getView().getModel("myParam");
            var oData_T_EST = oModel.getProperty("/T_EST");

            this.getView().byId("DP10").setValue("");

            let o_fecha = new Date(),
                o_mes = o_fecha.getMonth() + 1,
                o_anio = o_fecha.getFullYear();
            if (o_mes < 10) { o_mes = "0" + o_mes } else { o_mes = o_mes };
            var o_fecha_inicio = o_anio + "-" + o_mes;

            oModel.setProperty("/valueDP10", new Date());

            var o_estados = "";
            /* var v_usuarioACC = oModel.getProperty("/usuarioACC");
            if (v_usuarioACC == "CLI") {
                o_estados = "CREA,ENAC,ESEN,REEN";
            } else if (v_usuarioACC == "CON") {
                o_estados = "ASIG,REPR,ESAP,ESPR";
            } else if (v_usuarioACC == "DSP") {
                o_estados = "CREA,ESQA,REQA";
            } else if (v_usuarioACC == "JSE") {
                o_estados = "CREA,ESQA,REQA";
            } */
            /* for (let i = 0; i < oData_T_EST.length; i++) {
                if (oData_T_EST[i].ESTADO !== "BORR") {
                    if (i === 0) {
                        o_estados = o_estados + oData_T_EST[i].ESTADO;
                    } else {
                        o_estados = o_estados + "," + oData_T_EST[i].ESTADO;
                    }
                }
            } */

            /* $.ajax({
                type: "GET",
                url: "RcomTicketsWebQAS/getTicket.php?ESTADO=" + o_estados + "&TIPO=*&USR=" + oModel.getProperty("/usuario") + "",
                success: function (response) {
                    var oModel = this.getView().getModel("myParam");
                    oModel.setProperty("/LIST_TICKET", JSON.parse(response));
                    oModel.setProperty("/LIST_TICKET_2", JSON.parse(response));
                    this.getView().setModel(oModel);
                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                }.bind(this)
            }); */

            $.ajax({
                type: "GET",
                url: "RcomTicketsWebQAS/getTicketReport.php?Fec=" + o_fecha_inicio + "",
                success: function (response) {
                    var oModel = this.getView().getModel("myParam");
                    oModel.setProperty("/LIST_TICKET", JSON.parse(response));
                    oModel.setProperty("/LIST_TICKET_2", JSON.parse(response));
                    this.getView().setModel(oModel);
                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                }.bind(this)
            });
        },
        onGOTOTAL2: function () {
            var url = "/odataent/odata2.svc/";
            var oModelMyParam = this.getView().getModel("myParam");
            var othis = this;
            var oModel = othis.getView().getModel("myParam");
            var test = oModel.getProperty("/LIST_TICKET");
            var varfiltroEstado = this.byId("idmulticbo").getSelectedKeys();
            console.log(varfiltroEstado);

            var o_estados = "";
            /* var v_usuarioACC = oModel.getProperty("/usuarioACC");
            if (v_usuarioACC == "CLI") {
                o_estados = "CREA,ENAC,ESEN,REEN";
            } else if (v_usuarioACC == "CON") {
                o_estados = "ASIG,REPR,ESAP,ESPR";
            } else if (v_usuarioACC == "DSP") {
                o_estados = "CREA,ESQA,REQA";
            } else if (v_usuarioACC == "JSE") {
                o_estados = "CREA,ESQA,REQA";
            } */
            for (let i = 0; i < varfiltroEstado.length; i++) {
                if (i === 0) {
                    o_estados = o_estados + varfiltroEstado[i];
                } else {
                    o_estados = o_estados + "," + varfiltroEstado[i];
                }
            }

            $.ajax({
                type: "GET",
                url: "RcomTicketsWebQAS/getTicket.php?ESTADO=" + o_estados + "&TIPO=*&USR=" + oModel.getProperty("/usuario") + "",
                success: function (response) {
                    var oModel = this.getView().getModel("myParam");
                    oModel.setProperty("/LIST_TICKET", JSON.parse(response));
                    oModel.setProperty("/LIST_TICKET_2", JSON.parse(response));
                    this.getView().setModel(oModel);
                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                }.bind(this)
            });
        },
        pressEliminartest: function (evt) {
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var dialogD = new sap.m.Dialog({
                title: "Mensaje de confirmación",
                type: "Message",
                state: "Information",
                content: new sap.m.Text({
                    text: "¿Seguró que desea eliminar el usuario " + objeto.NRO_TICKET + "."
                }),
                beginButton: new sap.m.Button({
                    text: "Sí",
                    type: "Accept",
                    press: function () {
                        dialogD.setBusy(true);
                        var url = "/odataent/odata2.svc/";
                        var oModel = new sap.ui.model.odata.v2.ODataModel(url, true);
                        /*oModel.remove("/T_USUARIO_PRDs(USR_LOGIN='" + objeto.USR_LOGIN + "',USR_SAP='" + objeto.USR_SAP + "')", {*/
                        var oHeaders = { 'X-CSRF-Token': this.token }
                        $.ajax(this.varTableURL + "/" + this.varTableT_USUARIO + "(USR_LOGIN='" + objeto.USR_LOGIN + "',USR_SAP='" + objeto.USR_SAP + "')", {
                            type: 'DELETE',
                            //headers: oHeaders,
                            contentType: "application/json",
                            dataType: "json",
                            success: function (data) {
                                //this.obtenerUsuarios();
                                dialogD.setBusy(false);
                                dialogD.close();
                                var dialogA = new sap.m.Dialog({
                                    title: "Se eliminó con éxito",
                                    type: "Message",
                                    state: "Success",
                                    content: new sap.m.Text({
                                        text: "Se eliminó correctamente el ticket " + objeto.NRO_TICKET + "."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {

                                            dialogA.close();
                                        }.bind(this)
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)

                                });
                                dialogA.open();
                            }.bind(this),
                            error: function (data) {
                                dialogD.setBusy(false);
                                var dialogA = new sap.m.Dialog({
                                    title: "Se ha generado un error",
                                    type: "Message",
                                    state: "Error",
                                    content: new sap.m.Text({
                                        text: "No se actualizó correctamente el ticket."
                                    }),
                                    beginButton: new sap.m.Button({
                                        text: "OK",
                                        type: "Accept",
                                        press: function () {
                                            dialogA.close();
                                        }
                                    }),
                                    afterClose: function (response) {
                                        dialogA.destroy();
                                    }.bind(this)
                                });
                                dialogA.open();

                                dialogD.close();
                            }.bind(this)
                        });

                    }.bind(this)
                }),
                endButton: new sap.m.Button({
                    text: "No",
                    type: "Accept",
                    press: function () {
                        dialogD.close();
                    }
                }),
                afterClose: function (response) {
                    dialogD.destroy();
                }.bind(this)

            });
            dialogD.open();

        },
        pressEliminarUsuario: async function (evt) {
            var oModel = this.getView().getModel("myParam");
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            if (objeto.ESTADO == "CREA") {
                try {
                    let ok = await this.MessageBoxPress('information', "Está seguro que quieres eliminar el registro?")
                    if (ok) {
                        var urlAjax = "RcomTicketsWebQAS/getTicket.php";
                        var data = {
                            "METHOD": "D",
                            "ID_TICKET": objeto.ID_TICKET
                        }
                        BusyIndicator.show(0);
                        var that = this;
                        if (ind_conecta_json_sap === 1) {
                            this.f_ajax('POST', urlAjax, data, oModel.getProperty("/token"))
                                .then(function (dataRes) {
                                    BusyIndicator.hide();
                                    //if (dataRes === "Record deleted successfully") {
                                    MessageToast.show("Registro eliminado exitosamente");
                                    that.onGOTOTAL();
                                    //} else {  
                                    //    MessageToast.show("Error al crear el area: " + dataRes.MESSAGE);
                                    //}
                                }.bind(this))
                                .catch(function (error) {
                                    BusyIndicator.hide();
                                    MessageToast.show("Error al crear el area: " + (error.descripcion || error.message || "Error desconocido"));
                                });
                        } else {
                            BusyIndicator.hide();
                            MessageToast.show("Registro eliminada exitosamente");
                            that.onGOTOTAL();
                        }
                    }
                } catch (error) {
                    BusyIndicator.hide();
                    console.log(error);
                    if (error == undefined) {
                        MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor");
                    }
                    else {
                        if (error.descripcion != undefined) { MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor (" + error.descripcion + ")"); }
                        else if (error.message != undefined) { MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor (" + error.message + ")"); }
                        else { MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor"); }
                    }
                    return;
                }
            } else {
                MessageToast.show("Solo se pueden eliminar tickets en estado CREADO");
            }

        },
        handleSelectionFinish: function (oEvent) {
            var selectedItems = oEvent.getParameter("selectedItems");
            var messageText = "";

            for (var i = 0; i < selectedItems.length; i++) {
                messageText += "'" + selectedItems[i].getKey() + "'";
                if (i != selectedItems.length - 1) {
                    messageText += ",";
                }
            }

            //messageText += "]";
            this.varFiltroest = messageText;
            console.log(messageText);

        },
        handleSelectionFinishtick: function (oEvent) {
            var selectedItems = oEvent.getParameter("selectedItems");
            var messageText = "";

            for (var i = 0; i < selectedItems.length; i++) {
                messageText += "'" + selectedItems[i].getText() + "'";
                if (i != selectedItems.length - 1) {
                    messageText += ",";
                }
            }

            //messageText += "]";
            this.varFiltrotip = messageText;
            console.log(messageText);

        },
        onSearchUsuario: function (oEvt) {

            var oModel = this.getView().getModel("myParam");
            var aFilters = [];
            var aFiltersG = [];
            var realizarFiltro = true;
            var sQuery = oEvt.getSource().getValue();

            var o_data_2 = oModel.getProperty("/LIST_TICKET_2");

            let o_vector = o_data_2;
            let o_vector_1 = [];
            let o_llave_1 = {};
            if (sQuery !== "") {
                o_vector.forEach(reg => {
                    if (reg.NRO_TICKET.includes(sQuery)) {
                        o_llave_1 = {};
                        o_llave_1 = reg;
                        o_vector_1.push(o_llave_1);
                    }
                });
                o_vector = o_vector_1;
            }
            oModel.setProperty("/LIST_TICKET", o_vector);
        },

        handleChangeFechaMes: function (oEvent) {

            let o_value = oEvent.getParameter("value");
            console.log(o_value);

            var oModel = this.getView().getModel("myParam");
            var aFilters = [];
            var aFiltersG = [];
            var realizarFiltro = true;

            var o_fecha_inicio = o_value;

            /* var o_data_2 = oModel.getProperty("/LIST_TICKET_2");

            let o_vector = o_data_2;
            let o_vector_1 = [];
            let o_llave_1 = {};
            if (o_value !== "") {
                o_vector.forEach(reg => {
                    if (reg.FEC_SOL.substring(0, 7) === o_value) {
                        o_llave_1 = {};
                        o_llave_1 = reg;
                        o_vector_1.push(o_llave_1);
                    }
                });
                o_vector = o_vector_1;
            }
            oModel.setProperty("/LIST_TICKET", o_vector); */

            $.ajax({
                type: "GET",
                url: "RcomTicketsWebQAS/getTicketReport.php?Fec=" + o_fecha_inicio + "",
                success: function (response) {
                    var oModel = this.getView().getModel("myParam");
                    oModel.setProperty("/LIST_TICKET", JSON.parse(response));
                    oModel.setProperty("/LIST_TICKET_2", JSON.parse(response));
                    this.getView().setModel(oModel);
                }.bind(this),
                error: function (oError) {
                    console.log(oError)
                }.bind(this)
            });
        },

        onCancelar: function (idDialog) {
            this.byId(`${idDialog}`).close();
            this.byId(`${idDialog}`).destroy();
        },
        onPressEditarTicket: function (evt) {
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var model = this.getView().getModel("myParam");
            sap.ui.getCore().setModel(model);
            var oView = this.getView();
            var oModel = this.getView().getModel("myParam");
            var listest = oModel.getProperty("/T_EST_AUT");
            var oPerfilUser = oModel.getProperty("/usuarioACC");

            if (listest.filter(a => a.EST_ACT == objeto.ESTADO).length > 0 || oPerfilUser === "DSP") {
                if (!this.byId("dialogCrearTicket")) {
                    sap.ui.xmlfragment(oView.getId(), `nsnew.uisemtick.view.fragments.CrearTicket`, this);
                    oView.addDependent(this.byId("dialogCrearTicket"));

                    this.byId("dialogCrearTicket").setTitle(`Editar Ticket`);
                    this.byId("dialogCrearTicket").open();

                    this.dialog_data("editar", objeto, "dialogCrearTicket");
                    this.getView().byId("idLblusr").setVisible(false);
                    this.getView().byId("iduser").setVisible(false);

                    this.getView().byId("idDtpFecIniEst").setVisible(true);
                    this.getView().byId("idDtpFecFinEst").setVisible(true);
                    this.getView().byId("idDtpFecIniEnt").setVisible(true);
                    this.getView().byId("idDtpFecFinEnt").setVisible(true);

                    this.getView().byId("idLbltxtDct1").setVisible(false);
                    this.getView().byId("idLbltxtDct2").setVisible(false);
                    if (oPerfilUser === "DSP" || oPerfilUser === "CLI") {
                        this.getView().byId("idLbltxtDct1").setVisible(true);
                        this.getView().byId("idLbltxtDct2").setVisible(true);
                    }

                    if (oPerfilUser === "DSP") {
                        this.getView().byId("iduser").setVisible(true);
                    }

                    this.getView().byId("idDtpFecIniEst").setEnabled(true);
                    this.getView().byId("idDtpFecFinEst").setEnabled(true);
                    this.getView().byId("idDtpFecIniEnt").setEnabled(true);
                    this.getView().byId("idDtpFecFinEnt").setEnabled(true);
                    if (oPerfilUser === "CLI") {
                        this.getView().byId("idDtpFecIniEst").setEnabled(false);
                        this.getView().byId("idDtpFecFinEst").setEnabled(false);
                        this.getView().byId("idDtpFecIniEnt").setEnabled(false);
                        this.getView().byId("idDtpFecFinEnt").setEnabled(false);
                    }

                } else {
                    /*                 oAreaModel.setData({
                                        AREA: "",
                                        DESC_AREA: "",
                                        OBJ_CO: "" 
                                    }); */

                    this.byId("dialogCrearTicket").open();
                    this.dialog_data("crear", objeto, "dialogCrearTicket");

                }
            } else {
                MessageToast.show("No se puede editar registro");
            }


        },
        onPressCambiarTicket: function (evt) {
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();
            var model = this.getView().getModel("myParam");
            sap.ui.getCore().setModel(model);
            var oView = this.getView();
            var oModel = this.getView().getModel("myParam");
            var listest = oModel.getProperty("/T_EST_AUT");
            var listestadof = (listest.filter(a => a.EST_ACT == objeto.ESTADO) > 0) ? (listest.filter(a => a.EST_ACT == objeto.ESTADO))[0].ESTADO : "";

            if (listest.filter(a => a.EST_ACT == objeto.ESTADO).length > 0 && listestadof != "BORR") {
                if (!this.byId("dialogCrearTicket")) {
                    sap.ui.xmlfragment(oView.getId(), `nsnew.uisemtick.view.fragments.CrearTicket`, this);
                    oView.addDependent(this.byId("dialogCrearTicket"));

                    this.byId("dialogCrearTicket").setTitle(`Cambiar Estado`);
                    this.byId("dialogCrearTicket").open();

                    this.dialog_data("cambiar", objeto, "dialogCrearTicket");
                    this.getView().byId("idLblusr").setVisible(false);
                    this.getView().byId("iduser").setVisible(false);

                    this.getView().byId("idDtpFecIniEst").setVisible(false);
                    this.getView().byId("idDtpFecFinEst").setVisible(false);
                    this.getView().byId("idDtpFecIniEnt").setVisible(false);
                    this.getView().byId("idDtpFecFinEnt").setVisible(false);

                    this.getView().byId("idLbltxtDct1").setVisible(false);
                    this.getView().byId("idLbltxtDct2").setVisible(false);
                } else {
                    /*                 oAreaModel.setData({
                                        AREA: "",
                                        DESC_AREA: "",
                                        OBJ_CO: "" 
                                    }); */

                    // this.byId("dialogChangeTicket").open();
                    // this.dialog_data("crear", objeto, "dialogChangeTicket");       

                }
            } else {
                MessageToast.show("No se puede editar registro");
            }


        },
        dialog_data: function (type, objeto, p_idDialog) {
            this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLbltxtimgc").setVisible(false);
            this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLbltxtimglink").setVisible(false);
            this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLbltxtimg").setVisible(false);
            if (type == "editar") {
                var oModel = this.getView().getModel("myParam");
                var fileImg = {
                    FILE_IMG_NOMBRE: objeto.DESC_ADJ,
                    FILE_IMG_TIPO: "",
                    FILE_IMG_BINARIO: objeto.B64_ADJ,
                    ESTADO: "",
                }
                console.log("fileImg", fileImg)
                //this.getView().byId("chk_estadoImg").setEnabled(true);
                oModel.setProperty("/imgPreSubida", fileImg)

                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--txt_Imagenes").setVisible(true);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--txt_Imagenes").setValue(objeto.DESC_ADJ);

                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idticket").setValue(objeto.NRO_TICKET);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idmodulo").setSelectedKey(objeto.MODULO);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idcliente").setSelectedKey(objeto.COD_CLI);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idseveridad").setSelectedKey(objeto.SEVERIDAD);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idtipotick").setSelectedKey(objeto.TIPO);
                /* this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idest2").setSelectedKey(objeto.ESTADO);  */
                //GKMT

                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idesc").setValue(objeto.DESC_TICKET);

                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idDtpFecIniEst").setValue(objeto.FEC_INI_EST);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idDtpFecFinEst").setValue(objeto.FEC_FIN_EST);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idDtpFecIniEnt").setValue(objeto.FEC_INI_ENT);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idDtpFecFinEnt").setValue(objeto.FEC_FIN_ENT);

                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--iduser").setSelectedKey(objeto.USR_RESP);

                var listest = oModel.getProperty("/T_EST_AUT");
                oModel.setProperty("/T_EST_AUX", listest.filter(a => a.EST_ACT == objeto.ESTADO));
                if (listest.filter(a => a.EST_ACT == objeto.ESTADO && objeto.ESTADO != "CREA").length > 0) {
                    this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idest").setVisible(true);
                } else {
                    this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idest").setVisible(false);

                }
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLbltxtimg").setVisible(false);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLblest").setVisible(false);

                this.varidticket = objeto.ID_TICKET;
                this.varidobjeto = objeto;
            } else if (type == "PDF") {
                var oHtmlViewer = this.getView().byId("pdfViewer");
                var base64EncodedPDF = objeto; // the encoded string
                var decodedPdfContent = atob(base64EncodedPDF);
                var byteArray = new Uint8Array(decodedPdfContent.length)
                for (var i = 0; i < decodedPdfContent.length; i++) {
                    byteArray[i] = decodedPdfContent.charCodeAt(i);
                }
                var blob = new Blob([byteArray.buffer], { type: 'application/pdf' });
                var _pdfurl = URL.createObjectURL(blob);
                oHtmlViewer.setContent('<iframe src="' + _pdfurl + '" width="100%" height="600px;" frameborder="0"></iframe>');
            } else if (type == "cambiar") {
                var oModel = this.getView().getModel("myParam");
                var listest = oModel.getProperty("/T_EST_AUT");
                oModel.setProperty("/T_EST_AUX", listest.filter(a => a.EST_ACT == objeto.ESTADO));
                this.varidticket = objeto.ID_TICKET;
                this.varidobjeto = objeto;
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idest").setVisible(true);
                //this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLbltxtimg").setVisible(true); 
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idesc").setVisible(false);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLblest").setVisible(true);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idticket").setVisible(false);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idcliente").setVisible(false);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idmodulo").setVisible(false);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idseveridad").setVisible(false);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idtipotick").setVisible(false);
            }
            else {
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLbltxtimgc").setVisible(true);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLbltxtimglink").setVisible(true);

                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idest").setVisible(false);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idesc").setValue("");

                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--txt_Imagenes").setVisible(true);

                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLbltxtimg").setVisible(false);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLblest").setVisible(false);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idticket").setVisible(true);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idcliente").setVisible(true);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idmodulo").setVisible(true);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idseveridad").setVisible(true);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idtipotick").setVisible(true);
            }


        },
        f_format_t_estado: function (p_tipo) {
            var oModel = this.getView().getModel("myParam");
            var v_tabla = oModel.getProperty("/T_EST");

            if (p_tipo != null && p_tipo != undefined && p_tipo != "" && v_tabla != undefined && v_tabla != "") {
                var v_obj_buscado = v_tabla.find(function (item) { return item.ESTADO == p_tipo; });
                if (v_obj_buscado) { return v_obj_buscado.DESC_EST; }
                else { return p_tipo; }
            } else {
                return p_tipo;
            }
        },
        f_format_t_tipo: function (p_tipo) {
            var oModel = this.getView().getModel("myParam");
            var v_tabla = oModel.getProperty("/T_TIP");

            if (p_tipo != null && p_tipo != undefined && p_tipo != "" && v_tabla != undefined && v_tabla != "") {
                var v_obj_buscado = v_tabla.find(function (item) { return item.TIPO == p_tipo; });
                if (v_obj_buscado) { return v_obj_buscado.DESC_TIP; }
                else { return p_tipo; }
            } else {
                return p_tipo;
            }
        },
        txtVisibleAvatar1: function (chainString) {
            var oModel = this.getView().getModel("myParam");
            var v_usuarioACC = oModel.getProperty("/usuarioACC");
            if (v_usuarioACC !== "DSP") {
                if (chainString !== null && chainString !== undefined && chainString !== "") {
                    var oModel = this.getView().getModel("myParam");
                    var searchString = "CREA";
                    var o_estado_cli = oModel.getProperty("/usuarioACC");
                    //var searchString2 = ("CEAN", "CEAP", "CEAU", "CERE");
                    if (o_estado_cli == "CLI") {
                        if (chainString.includes(searchString) && !(["CEAN", "CEAP", "CEAU", "CERE"].some((X) => X == chainString))) {
                            return true;
                        } else {
                            return false;
                        }
                    } else if (o_estado_cli == "JSE" || o_estado_cli == "DSP") {
                        if (chainString.includes(searchString) && (["ASIG", "CREA", "ENAC", "ESAP", "ESEN", "ESPR", "ESQA", "REEN", "REPR", "REQA"].some((X) => X == chainString))) {
                            return true;
                        } else {
                            return false;
                        }
                    } else {
                        return false;
                    }
                } else {
                    return false;
                }
            } else {
                return true;
            }
        },
        txtVisibleAvatar2: function (chainString) {
            if (chainString !== null && chainString !== undefined && chainString !== "") {
                //var searchString = "CREA";
                //var searchString = ("CREA","CEAN","CEAP","CEAU","CERE");

                var oModel = this.getView().getModel("myParam");
                var listest = oModel.getProperty("/T_EST_AUT");
                if (listest.filter(a => a.EST_ACT == chainString).length > 0 && !(["CEAN", "CEAP", "CEAU", "CERE", "BORR"].some((X) => X == chainString))) {
                    return true;
                } else {
                    return false;
                }
            } else {
                return false;
            }
        },
        txtVisibleAvatar3: function (chainString) {
            var oModel = this.getView().getModel("myParam");
            var v_usuarioACC = oModel.getProperty("/usuarioACC");

            if (chainString !== null && chainString !== undefined && chainString !== "") {
                var searchString = "CREA";
                if (chainString.includes(searchString)) {
                    if (v_usuarioACC == "DSP") {
                        return false;
                    } else {
                        return true
                    }

                } else {
                    return false;
                }
            } else {
                return false;
            }
        },
        txtVisibleAvatar4: function (chainString) {
            if (chainString !== null && chainString !== undefined && chainString !== "") {
                if ((["ESQA", "REQA", "ESPR", "REPR", "ENAC", "ESEN", "REEN", null].some((X) => X == chainString))) {
                    return true;
                } else {
                    return false;
                }
            } else {
                return false;
            }
        },
        omchangeestado: function (chainString) {
            var v_idestaux = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idest").getSelectedKey();
            if (v_idestaux !== null && v_idestaux !== "") {
                if ((["ESQA", "REQA", "ESPR", "REPR", "ENAC", "ESEN", "REEN", null].some((X) => X == v_idestaux))) {
                    this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--txt_Imagenes").setVisible(true);
                    this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLbltxtimg").setVisible(true);
                    this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLblusr").setVisible(false);
                    this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--iduser").setVisible(false);
                    //return true;
                } else if (v_idestaux == "ASIG") {
                    this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLblusr").setVisible(true);
                    this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--iduser").setVisible(true);
                } else {
                    this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--txt_Imagenes").setVisible(false);
                    this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLbltxtimg").setVisible(false);
                    this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLblusr").setVisible(false);
                    this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--iduser").setVisible(false);
                    //return false;
                }
            } else {
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--txt_Imagenes").setVisible(false);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLbltxtimg").setVisible(false);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idLblusr").setVisible(false);
                this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--iduser").setVisible(false);
            }
        },
        editarTicket: function () {

            var objeto = this.varidobjeto;
            var v_nticket = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idticket").getValue();
            var v_idcliente = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idcliente").getSelectedKey();
            var v_idmodulo = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idmodulo").getSelectedKey();
            var v_idseveridad = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idseveridad").getSelectedKey();
            var v_idtipotick = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idtipotick").getSelectedKey();
            var v_idestaux = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idest").getSelectedKey();

            var v_idDtpFecIniEst = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idDtpFecIniEst").getValue();
            var v_idDtpFecFinEst = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idDtpFecFinEst").getValue();
            var v_idDtpFecIniEnt = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idDtpFecIniEnt").getValue();
            var v_idDtpFecFinEnt = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idDtpFecFinEnt").getValue();

            var v_iduser = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--iduser").getSelectedKey();

            var v_idest = (v_idestaux == "") ? objeto.ESTADO : v_idestaux;
            var v_idesc = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idesc").getValue();
            var v_imgupbase = "";
            var v_imgupdesc = "";
            var oModel = this.getView().getModel("myParam");
            let v_imgUp = oModel.getProperty("/imgPreSubida");
            if (v_imgUp != undefined) {
                var v_imgupbase = v_imgUp.FILE_IMG_BINARIO;
                var v_imgupdesc = v_imgUp.FILE_IMG_NOMBRE;
            }
            var data = {
                "METHOD": "U",
                "B64_ADJ": v_imgupbase,
                "DESC_ADJ": v_imgupdesc,
                "ID_TICKET": this.varidticket,
                "MODULO": v_idmodulo,
                "SEVERIDAD": v_idseveridad,
                "TIPO": v_idtipotick,
                "ESTADO": v_idest,
                "USR_RESP": v_iduser,
                "DESC_TICKET": v_idesc,
                "FEC_INI_EST": v_idDtpFecIniEst,
                "FEC_FIN_EST": v_idDtpFecFinEst,
                "FEC_INI_ENT": v_idDtpFecIniEnt,
                "FEC_FIN_ENT": v_idDtpFecFinEnt,
                "FEC_REA_EST": "",
                "FEC_REA_ENT": "",
                "SUBTIPO": ""
            };

            var urlAjax = "RcomTicketsWebQAS/getTicket.php";
            var oModel = this.getView().getModel("myParam");

            try {
                BusyIndicator.show(0);
                var that = this;
                if (ind_conecta_json_sap === 1) {
                    this.f_ajax('POST', urlAjax, data, oModel.getProperty("/token"))
                        .then(function (dataRes) {
                            BusyIndicator.hide();
                            //if (dataRes === "Record updated successfully") {
                            MessageToast.show("Ticket Actualizado exitosamente");
                            this.onGOTOTAL2();
                            that.onCancelar('dialogCrearTicket')
                            //} else {
                            //    that.onCancelar('dialogCrearUsuario')
                            //    MessageToast.show("Error al actualizar el usuario: " + dataRes.MESSAGE);
                            //}
                        }.bind(this))
                        .catch(function (error) {
                            BusyIndicator.hide();
                            MessageToast.show("Error al actualizar el usuario: " + (error.descripcion || error.message || "Error desconocido"));
                        });
                } else {
                    BusyIndicator.hide();
                    MessageToast.show("usuario actualizado exitosamente");
                    that.onCancelar('dialogCrearUsuario')
                }
            } catch (error) {
                BusyIndicator.hide();
                console.log(error);
                if (error == undefined) {
                    MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor");
                }
                else {
                    if (error.descripcion != undefined) { MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor (" + error.descripcion + ")"); }
                    else if (error.message != undefined) { MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor (" + error.message + ")"); }
                    else { MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor"); }
                }
                return;
            }
        },
        cambiarTicket: function () {

            var objeto = this.varidobjeto;
            var v_nticket = objeto.NRO_TICKET;
            var v_idcliente = objeto.COD_CLI;
            var v_idmodulo = objeto.MODULO;
            var v_idseveridad = objeto.SEVERIDAD;
            var v_idtipotick = objeto.TIPO;
            var v_idest = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idest").getSelectedKey();
            var v_iduser = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--iduser").getSelectedKey();
            var v_idesc = objeto.DESC_TICKET;
            var v_imgupbase = "";
            var v_imgupdesc = "";
            var oModel = this.getView().getModel("myParam");
            let v_imgUp = oModel.getProperty("/imgPreSubida");
            if (v_imgUp != undefined) {
                var v_imgupbase = v_imgUp.FILE_IMG_BINARIO;
                var v_imgupdesc = v_imgUp.FILE_IMG_NOMBRE;
            }
            var data = {
                "METHOD": "U",
                "B64_ADJ": v_imgupbase,
                "DESC_ADJ": v_imgupdesc,
                "ID_TICKET": this.varidticket,
                "MODULO": v_idmodulo,
                "SEVERIDAD": v_idseveridad,
                "TIPO": v_idtipotick,
                "ESTADO": v_idest,
                "USR_RESP": v_iduser,
                "DESC_TICKET": v_idesc,
                "FEC_INI_EST": "",
                "FEC_FIN_EST": "",
                "FEC_INI_ENT": "",
                "FEC_FIN_ENT": "",
                "FEC_REA_EST": "",
                "FEC_REA_ENT": "",
                "SUBTIPO": ""
            };

            var urlAjax = "RcomTicketsWebQAS/getTicket.php";
            var oModel = this.getView().getModel("myParam");

            try {
                BusyIndicator.show(0);
                var that = this;

                if (ind_conecta_json_sap === 1) {
                    this.f_ajax('POST', urlAjax, data, oModel.getProperty("/token"))
                        .then(function (dataRes) {
                            BusyIndicator.hide();
                            //if (dataRes === "Record updated successfully") {
                            MessageToast.show("Ticket Actualizado exitosamente");
                            that.onGOTOTAL();
                            that.onCancelar('dialogCrearTicket')
                            //} else {
                            //    that.onCancelar('dialogCrearUsuario')
                            //    MessageToast.show("Error al actualizar el usuario: " + dataRes.MESSAGE);
                            //}
                        }.bind(this))
                        .catch(function (error) {
                            BusyIndicator.hide();
                            MessageToast.show("Error al actualizar el usuario: " + (error.descripcion || error.message || "Error desconocido"));
                        });
                } else {
                    BusyIndicator.hide();
                    MessageToast.show("usuario actualizado exitosamente");
                    that.onCancelar('dialogCrearUsuario')
                }
            } catch (error) {
                BusyIndicator.hide();
                console.log(error);
                if (error == undefined) {
                    MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor");
                }
                else {
                    if (error.descripcion != undefined) { MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor (" + error.descripcion + ")"); }
                    else if (error.message != undefined) { MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor (" + error.message + ")"); }
                    else { MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor"); }
                }
                return;
            }
        },
        onFormTicket: function () {
            var oDialog = this.byId("dialogCrearTicket");
            var sTitle = oDialog.getTitle();

            if (sTitle === "Editar Ticket") {
                this.editarTicket()
            } else if (sTitle === "Cambiar Estado") {
                var oFileUploader = this.byId("txt_Imagenes");
                var v_oFileUploader = this.byId("txt_Imagenes").getVisible();

                var v_idest = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idest").getSelectedKey();
                var v_iduser = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--iduser").getSelectedKey();

                if (v_idest === "ASIG" && v_iduser === "") {
                    MessageToast.show("Debe seleccionar un usuario consultor");
                    return;
                }

                if (v_oFileUploader) {
                    if (!oFileUploader.getValue()) {
                        MessageToast.show("Escoger un archivo");
                        return;
                    } else {
                        this.cambiarTicket()
                    }
                } else {
                    this.cambiarTicket()
                }



            } else {
                this.onGuardarTicket()
            }
        },
        onGuardarTicket: function () {
            console.log("GUARDAR centro");
            var oView = this.getView();


            //var v_nticket = this.byId(sap.ui.core.Fragment.createId("dialogCrearTicket", "idticket"));


            var v_nticket = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idticket").getValue();
            var v_idcliente = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idcliente").getSelectedKey();
            var v_idmodulo = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idmodulo").getSelectedKey();
            var v_idseveridad = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idseveridad").getSelectedKey();
            var v_idtipotick = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idtipotick").getSelectedKey();
            var v_idest = "CREA";

            var v_idesc = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--idesc").getValue();
            var oModel = this.getView().getModel("myParam");
            var v_txt_Imag = this.byId("container-nsnew.uisemtick---Vista_Menu_Principal--txt_Imagenes").getValue();
            let v_imgUp = oModel.getProperty("/imgPreSubida");
            var v_imgupbase = "";
            var v_imgupdesc = "";
            if (v_imgUp != undefined) {
                var v_imgupbase = v_imgUp.FILE_IMG_BINARIO;
                var v_imgupdesc = v_imgUp.FILE_IMG_NOMBRE;
            }
            if (!v_nticket || !v_idcliente || !v_idmodulo || !v_idseveridad || !v_idtipotick || !v_idesc || !v_txt_Imag) {
                MessageToast.show("Por favor complete ");
                return;
            }

            this.guardarTicket(v_nticket, v_idcliente, v_idmodulo, v_idseveridad, v_idtipotick, v_idest, v_idesc, v_imgupbase, v_imgupdesc);
        },
        guardarTicket: function (v_nticket, v_idcliente, v_idmodulo, v_idseveridad, v_idtipotick, v_idest, v_idesc, v_imgupbase, v_imgupdesc) {


            var data = {
                "METHOD": "C",
                "B64_ADJ": v_imgupbase,
                "DESC_ADJ": v_imgupdesc,
                "NRO_TICKET": v_nticket,
                "COD_CLI": v_idcliente,
                "MODULO": v_idmodulo,
                "SEVERIDAD": v_idseveridad,
                "TIPO": v_idtipotick,
                "USR_RESP": "",
                "DESC_TICKET": v_idesc,
                "FEC_INI_EST": "",
                "FEC_FIN_EST": "",
                "FEC_INI_ENT": "",
                "FEC_FIN_ENT": "",
                "FEC_REA_EST": "",
                "FEC_REA_ENT": "",
                "SUBTIPO": ""
            };
            var oModel = this.getView().getModel("myParam");
            var urlAjax = "RcomTicketsWebQAS/getTicket.php";
            var oVectorJSON = JSON.stringify(data);
            var oHeaders = { 'X-CSRF-Token': this.token };
            try {

                BusyIndicator.show(0);
                var that = this;
                if (ind_conecta_json_sap === 1) {
                    this.f_ajax('POST', urlAjax, data, oModel.getProperty("/token"))
                        .then(function (dataRes) {
                            BusyIndicator.hide();
                            //if (dataRes === "New record created successfully") {
                            MessageToast.show("Ticket Creado exitosamente");
                            that.onGOTOTAL();
                            that.onCancelar('dialogCrearTicket')
                            //} else {
                            //    MessageToast.show("Error al crear el area: " + dataRes.MESSAGE); 
                            //    that.onCancelar('dialogCrearArea')
                            //}
                        }.bind(this))
                        .catch(function (error) {
                            BusyIndicator.hide();
                            MessageToast.show("Error al crear el area: " + (error.descripcion || error.message || "Error desconocido"));
                        });
                } else {
                    BusyIndicator.hide();
                    MessageToast.show("Ticket creado exitosamente");
                    that.onCancelar('dialogCrearTicket')
                }
            } catch (error) {
                BusyIndicator.hide();
                console.log(error);
                if (error == undefined) {
                    MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor");
                }
                else {
                    if (error.descripcion != undefined) { MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor (" + error.descripcion + ")"); }
                    else if (error.message != undefined) { MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor (" + error.message + ")"); }
                    else { MessageToast.show("Error en la consulta al servidor, póngase en contacto con el proveedor"); }
                }
                return;
            }
        },

        f_ajax: function (metodo, url, dataForm = undefined, p_token = undefined) {

            var that = this;

            return new Promise((resolve, reject) => {
                var ajaxConfig = {
                    type: metodo,
                    url: url,
                    headers: {
                        "X-CSRF-Token": p_token,
                    },
                    success: function (res) {
                        resolve(res);
                    },
                    error: function (error) {
                        var str_error = '';
                        console.log('error_rev'); console.log(error);
                        if (error.responseJSON != undefined && error.responseJSON.ITAB != undefined) {
                            for (var i = 0; i < error.responseJSON.ITAB.length; i++) {
                                if (str_error == '') {
                                    str_error = error.responseJSON.ITAB[i].MESSAGE;
                                } else {
                                    str_error = str_error + "; " + error.responseJSON.ITAB[i].MESSAGE;
                                }
                            }
                        } else {
                            console.log('error'); console.log(error);
                            if (error.status != undefined) {
                                if (error.status == "401") {
                                    sap.m.MessageBox.information("No autorizado para realizar la acción, por favor ingrese nuevamente con un usuario autorizado");
                                    that.f_logout();
                                    return;
                                }
                                else {
                                    //if(error.responseText != undefined && error.statusText != undefined) {str_error = "Mensaje " + error.status + " (" + error.responseText + " - " + error.statusText + ")";}
                                    //else if(error.responseText != undefined) {str_error = "Mensaje " + error.status + " (" + error.responseText + ")";} 
                                    //else 
                                    if (error.statusText != undefined) { str_error = "Mensaje " + error.status + " (" + error.responseText + ")"; }
                                    else { str_error = "Mensaje " + error.status }
                                }
                            }
                            else {
                                //if(error.responseText != undefined && error.statusText != undefined) {str_error = "Mensaje (" + error.responseText + " - " + error.statusText + ")";} 
                                //else if(error.responseText != undefined) {str_error = "Mensaje (" + error.responseText + ")";} 
                                //else 
                                if (error.statusText != undefined) { str_error = "Mensaje (" + error.statusText + ")"; }
                                else { str_error = "Mensaje" }
                            }
                        }
                        var errorObj = { cod: 'Error', descripcion: str_error };
                        reject(errorObj);
                    }
                };

                if (metodo == 'POST') {
                    ajaxConfig.type = 'POST';
                    ajaxConfig.data = dataForm ? JSON.stringify(dataForm) : undefined;
                }

                $.ajax(ajaxConfig);
            });
        },
        MessageBoxPress: function (typeMsm, titleMsm) {
            return new Promise((resolve, reject) => {
                sap.m.MessageBox[typeMsm](titleMsm, {
                    title: "Mensaje de confirmacion",
                    actions: [sap.m.MessageBox.Action.OK, sap.m.MessageBox.Action.CANCEL],
                    emphasizedAction: sap.m.MessageBox.Action.OK,
                    onClose: function (sAction) {
                        let res = false
                        if (sAction == sap.m.MessageBox.Action.OK) {
                            res = true
                        }
                        resolve(res);
                    }
                });
            });
        },
        onPressPDF: function (evt) {
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject().B64_ADJ;
            //var oHtmlViewer = this.getView().byId("pdfViewer");
            var base64EncodedPDF = objeto; // the encoded string
            var decodedPdfContent = atob(base64EncodedPDF);
            var byteArray = new Uint8Array(decodedPdfContent.length)
            for (var i = 0; i < decodedPdfContent.length; i++) {
                byteArray[i] = decodedPdfContent.charCodeAt(i);
            }
            var blob = new Blob([byteArray.buffer], { type: 'application/pdf' });
            var _pdfurl = URL.createObjectURL(blob);
            this._pdfViewer.setSource(_pdfurl);
            this._pdfViewer.setTitle("Vista Previa");
            this._pdfViewer.open();
        },
        f_descargar_base64: function (evt) {

            // Obtener el contexto del elemento de la tabla que fue clickeado
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();

            this.getView().setBusy(true);
            $.ajax({
                type: "GET",
                url: "RcomTicketsWebQAS/getAdj.php?ID=" + objeto.ID_TICKET + "" + "?$format=json",
                success: function (response) {
                    var oModel = this.getView().getModel("myParam");
                    console.log(JSON.parse(response));
                    this.getView().setBusy(false);

                    var v_nombre_fichero = JSON.parse(response).DESC_ADJ;
                    var v_base64_descarga = JSON.parse(response).B64_ADJ;

                    if (v_base64_descarga === "") {
                        sap.m.MessageToast.show("No hay archivo adjunto para descargar.");
                        return;
                    }

                    // Crear un enlace temporal para descargar el archivo
                    var link = document.createElement("a");
                    //link.href = "data:" + sMimeType + ";base64," + sBase64;
                    link.href = "data:application/octet-stream;base64," + v_base64_descarga;
                    //link.download = sFileName;
                    link.download = v_nombre_fichero;
                    link.click();

                    // Limpieza
                    link.remove();
                }.bind(this),
                error: function (oError) {
                    console.log(oError);
                    this.getView().setBusy(false);
                }.bind(this)
            });

           /*  var v_nombre_fichero = DESC_ADJ;
            var v_base64_local = B64;        //base64 del cargado local
            var v_base64_adj_web = B64;  //base64 de la web
            var v_base64_descarga;

            // Comprobar si el base64 existe
            if (!v_base64_local && !v_base64_adj_web) {
                sap.m.MessageToast.show("No hay archivo adjunto para descargar.");
                return;
            }

            if (!v_base64_local) {
                v_base64_descarga = v_base64_adj_web;
            }
            else {
                v_base64_descarga = v_base64_local;
            }
            // Crear un enlace temporal para descargar el archivo
            var link = document.createElement("a");
            //link.href = "data:" + sMimeType + ";base64," + sBase64;
            link.href = "data:application/octet-stream;base64," + v_base64_descarga;
            //link.download = sFileName;
            link.download = v_nombre_fichero;
            link.click();

            // Limpieza
            link.remove(); */

        },
        onPreviewPDF: function (evt) {
            console.log("PDF");
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject().B64_ADJ;
            // Sample Base64 string, replace with your actual Base64 string
            var base64PDF = objeto; // Truncated Base64 string
            var pdfDataUrl = base64PDF;
            var oView = this.getView();
            sap.ui.xmlfragment(oView.getId(), `nsnew.uisemtick.view.fragments.PDFPreview`, this);
            oView.addDependent(this.byId("pdfDialog"));

            this.byId("pdfDialog").setTitle(`PDF`);
            this.byId("pdfDialog").open();
            this.dialog_data("PDF", pdfDataUrl, "pdfDialog");
            // Get the dialog and set the HTML content
            //var oDialog = this.getView().byId("pdfDialog");


            // Open the dialog      

            //oDialog.open();
        },
        ontest: function (evt) {
            console.log("PDF");
            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject().B64_ADJ;
            // Sample Base64 string, replace with your actual Base64 string
            var base64PDF = objeto; // Truncated Base64 string
            var pdfDataUrl = "data:application/pdf;base64," + base64PDF;

            window.open("data:application/pdf," + encodeURI(pdfDataUrl));

        },
        onCloseDialog: function () {
            // Close the dialog
            var oDialog = this.getView().byId("pdfDialog");
            oDialog.close();
        },

        btn_principal: function () { //MM-AJUSTES-MEJORA

            this.getRouter().navTo("Vista_Menu_Principal") 
        },
    });
});