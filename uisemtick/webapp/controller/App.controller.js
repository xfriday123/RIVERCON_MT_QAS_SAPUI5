sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
], (Controller,Fragment) => {
    "use strict";

    return Controller.extend("nsnew.uisemtick.controller.App", {
        onInit() {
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
                                                this.obtenerCentroCosto();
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
            //var oCentroModel = new JSONModel({ OBJ_CO: "", DESC_OBJ_CO: "" });
            //oView.setModel(oCentroModel, "centroModel");
            if (!this.byId("dialogCrearTicket")) {
                Fragment.load({ id: oView.getId(), name: "nsaiqm.ui5appsqm.view.fragments.CrearTicket",  controller: this }).then(function (oDialog) {
                    oView.addDependent(oDialog);
                    oDialog.setTitle(`Crear Ticket`);  
                    oDialog.open(); 

                });
            } else {
                //oCentroModel.setData({ OBJ_CO: "", DESC_OBJ_CO: "" });
                this.byId("dialogCrearTicket").open();
            }
        },
        onPressCreaUsuarios: function () {
            var oView = this.getView();
            var oCentroModel = new JSONModel({ OBJ_CO: "", DESC_OBJ_CO: "" });
            oView.setModel(oCentroModel, "centroModel");
            if (!this.byId("dialogCrearTicket")) {
                Fragment.load({ id: oView.getId(), name: "nsnew.uisemtick.view.fragments.CrearTicket",  controller: this }).then(function (oDialog) {
                    oView.addDependent(oDialog);
                    oDialog.setTitle(`Crear Usuario`);  
                    oDialog.open(); 

                });
            } else {
                oCentroModel.setData({ OBJ_CO: "", DESC_OBJ_CO: "" });
                this.byId("dialogCrearTicket").open();
            }
        },
    });
});