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
    return Controller.extend("nsnew.uisemtick.controller.Vista_Time_Report", {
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
            this.getRouter().getRoute("Vista_Time_Report").attachMatched(this._onRouteMatched, this);
        },
        getRouter: function () { return sap.ui.core.UIComponent.getRouterFor(this); },

        f_logout: function () {
            window.location.replace('./logout');
        },

        _onRouteMatched: async function () {
            console.log("OK ROUTER")

            var oModel = this.getView().getModel("myParam");
            var v_nombre_usuario = "";

            this.getView().byId("idTablaTimeReport").setVisible(true);
            this.getView().byId("idTablaTimeReportDetalle").setVisible(false);
            oModel.setProperty("/oListNumTicket2", []);

            new Promise((resolve, reject) => {
                $.ajax({
                    type: "GET",
                    async: false,
                    url: "RcomTicketsWebQAS/getTicketTR.php?$format=json",
                    success: function (response) {
                        var oModel = this.getView().getModel("myParam");
                        console.log(JSON.parse(response));
                        this.getView().setBusy(false);

                        var oDataTimeReport = JSON.parse(response);
                        console.log(oDataTimeReport);

                        var o_vector = [];
                        var o_llave = {};
                        oDataTimeReport.forEach(reg => {
                            o_llave = {};
                            o_llave.COD = reg.ID_TICKET;
                            o_llave.DES = reg.NRO_TICKET;
                            o_llave.CCI = reg.COD_CLI;
                            o_vector.push(o_llave);
                        });

                        oModel.setProperty("/oListNumTicket", o_vector);
                    }.bind(this),
                    error: function (oError) {
                        console.log(oError);
                        this.getView().setBusy(false);
                    }.bind(this)
                });
            });

            await this.met_obtener_time_report_1();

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
                    var v_token = response.getResponseHeader('X-CSRF-Token');
                    //console.log('v_token', v_token);
                    oModel.setProperty("/token", v_token);
                    oModel.setProperty("/usuario", result);
                    oModel.setProperty("/v_nombre_usuario", v_nombre_usuario);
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

        onBeforeRendering: function () {
            console.log("onbeforerendering");
            var oModel = this.getView().getModel("myParam");
            var v_nombre_usuario = "";

            new Promise((resolve, reject) => {

                $.ajax({
                    type: "GET",
                    async: false,
                    url: "RcomTicketsWebQAS/getTipTarea.php?$format=json",
                    success: function (response) {
                        var oModel = this.getView().getModel("myParam");
                        console.log(JSON.parse(response));
                        this.getView().setBusy(false);

                        var oDataTimeReport = JSON.parse(response);
                        console.log(oDataTimeReport);

                        var o_vector = [];
                        var o_llave = {};
                        oDataTimeReport.forEach(reg => {
                            o_llave = {};
                            o_llave.COD = reg.TIPO;
                            o_llave.DES = reg.DESC_TIP;
                            o_vector.push(o_llave);
                        });

                        oModel.setProperty("/oListTipoTarea", o_vector);
                    }.bind(this),
                    error: function (oError) {
                        console.log(oError);
                        this.getView().setBusy(false);
                    }.bind(this)
                });

                $.ajax({
                    type: "GET",
                    async: false,
                    url: "RcomTicketsWebQAS/getClientes.php?$format=json",
                    success: function (response) {
                        var oModel = this.getView().getModel("myParam");
                        console.log(JSON.parse(response));
                        this.getView().setBusy(false);

                        var oDataTimeReport = JSON.parse(response);
                        console.log(oDataTimeReport);

                        var o_vector = [];
                        var o_llave = {};
                        oDataTimeReport.forEach(reg => {
                            o_llave = {};
                            o_llave.COD = reg.COD_CLI;
                            o_llave.DES = reg.NOM_CLI;
                            o_vector.push(o_llave);
                        });

                        oModel.setProperty("/oListCliente", o_vector);
                    }.bind(this),
                    error: function (oError) {
                        console.log(oError);
                        this.getView().setBusy(false);
                    }.bind(this)
                });
            });
        },

        fun_validar_fecha: function (s_fecha) {

            var o_respuesta = false;

            var o_fecha_ant = new Date(this.fun_formato_fecha(this.fun_suma_dias(new Date(), -7)) + " 00:00:00");
            var o_fecha = new Date(s_fecha + " 00:00:00");
            var o_fecha_hoy = new Date(this.fun_formato_fecha(this.fun_suma_dias(new Date(), 0)) + " 00:00:00");
            console.log(o_fecha_ant);
            console.log(o_fecha_hoy);

            if (o_fecha_ant <= o_fecha && o_fecha <= o_fecha_hoy) {
                o_respuesta = true;
            }

            return o_respuesta;
        },

        met_obtener_time_report_1: function () {

            var oModel = this.getView().getModel("myParam");

            new Promise((resolve, reject) => {

                this.getView().setBusy(true);

                var o_fecha_ant = this.fun_formato_fecha(this.fun_suma_dias(new Date(), -7));
                var o_fecha_hoy = this.fun_formato_fecha(this.fun_suma_dias(new Date(), 0));
                console.log(o_fecha_ant);
                console.log(o_fecha_hoy);

                this.getView().byId("idFechaIni").setValue(o_fecha_ant);
                this.getView().byId("idFechaFin").setValue(o_fecha_hoy);

                $.ajax({
                    type: "GET",
                    url: "RcomTicketsWebQAS/getTR.php?FecD=" + o_fecha_ant + "&FecH=" + o_fecha_hoy + "?$format=json",
                    success: function (response) {
                        var oModel = this.getView().getModel("myParam");
                        console.log(JSON.parse(response));
                        this.getView().setBusy(false);

                        var oDataTimeReport = JSON.parse(response);

                        var o_vector = [];
                        var o_llave = {};
                        oDataTimeReport.forEach(reg => {
                            o_llave = {};
                            o_llave.ID = reg.ID_TAREA;
                            o_llave.USUARIO = reg.USR_CONSULTOR;
                            o_llave.FECHA = reg.FECHA;
                            o_llave.TIPO_TAREA = reg.TIPO;
                            o_llave.CLIENTE = reg.COD_CLI;
                            o_llave.HORAS = reg.HORAS;
                            o_llave.NUM_TICKET = reg.NRO_TICKET;
                            o_llave.DESCRIPCION = reg.DESC_TAREA;
                            o_vector.push(o_llave);
                        });

                        oModel.setProperty("/oListTimeReport1", o_vector);

                        const sumaHorasPorFecha = o_vector.reduce((acc, curr) => {
                            if (acc[curr.FECHA]) {
                                acc[curr.FECHA] += parseFloat(curr.HORAS);
                            } else {
                                acc[curr.FECHA] = parseFloat(curr.HORAS);
                            }
                            return acc;
                        }, {});

                        const resultado = Object.keys(sumaHorasPorFecha).map(fecha => ({
                            FECHA: fecha,
                            HORAS: sumaHorasPorFecha[fecha],
                            ESTADO: this.fun_estado_horas(sumaHorasPorFecha[fecha])
                        }));

                        console.log(resultado);

                        oModel.setProperty("/oListTimeReport2", resultado);
                    }.bind(this),
                    error: function (oError) {
                        console.log(oError);
                        this.getView().setBusy(false);
                    }.bind(this)
                });
            });
        },

        met_obtener_time_report_2: function (s_fec_ini, s_fec_fin) {

            var oModel = this.getView().getModel("myParam");

            new Promise((resolve, reject) => {

                var o_fecha_ant = s_fec_ini;
                var o_fecha_hoy = s_fec_fin;
                console.log(o_fecha_ant);
                console.log(o_fecha_hoy);

                $.ajax({
                    type: "GET",
                    url: "RcomTicketsWebQAS/getTR.php?FecD=" + o_fecha_ant + "&FecH=" + o_fecha_hoy + "?$format=json",
                    success: function (response) {
                        var oModel = this.getView().getModel("myParam");
                        console.log(JSON.parse(response));
                        this.getView().setBusy(false);

                        var oDataTimeReport = JSON.parse(response);

                        var o_vector = [];
                        var o_llave = {};
                        oDataTimeReport.forEach(reg => {
                            o_llave = {};
                            o_llave.ID = reg.ID_TAREA;
                            o_llave.USUARIO = reg.USR_CONSULTOR;
                            o_llave.FECHA = reg.FECHA;
                            o_llave.TIPO_TAREA = reg.TIPO;
                            o_llave.CLIENTE = reg.COD_CLI;
                            o_llave.HORAS = reg.HORAS;
                            o_llave.NUM_TICKET = reg.NRO_TICKET;
                            o_llave.DESCRIPCION = reg.DESC_TAREA;
                            o_vector.push(o_llave);
                        });

                        oModel.setProperty("/oListTimeReport1", o_vector);

                        const sumaHorasPorFecha = o_vector.reduce((acc, curr) => {
                            if (acc[curr.FECHA]) {
                                acc[curr.FECHA] += parseFloat(curr.HORAS);
                            } else {
                                acc[curr.FECHA] = parseFloat(curr.HORAS);
                            }
                            return acc;
                        }, {});

                        const resultado = Object.keys(sumaHorasPorFecha).map(fecha => ({
                            FECHA: fecha,
                            HORAS: sumaHorasPorFecha[fecha],
                            ESTADO: this.fun_estado_horas(sumaHorasPorFecha[fecha])
                        }));

                        console.log(resultado);

                        oModel.setProperty("/oListTimeReport2", resultado);

                        this.getView().byId("idTablaTimeReport").setVisible(true);
                        this.getView().byId("idTablaTimeReportDetalle").setVisible(false);
                    }.bind(this),
                    error: function (oError) {
                        console.log(oError);
                        this.getView().setBusy(false);
                    }.bind(this)
                });
            });
        },

        btn_menu: function () {

            this.getRouter().navTo("Vista_Menu_Principal")
        },

        btn_filtrar: function () {

            let o_fec_ini = this.getView().byId("idFechaIni").getValue();
            let o_fec_fin = this.getView().byId("idFechaFin").getValue();
            console.log(o_fec_ini);
            console.log(o_fec_fin);

            if (o_fec_ini.trim() === "" || o_fec_fin.trim() === "") {
                MessageToast.show("Favor de ingresar una fecha de inicio y fin");
                return;
            }

            if (new Date(o_fec_ini + " 00:00") > new Date(o_fec_fin + " 00:00")) {
                MessageToast.show("La fecha de inicio es mayor que la fecha final.");
                return;
            }

            this.met_obtener_time_report_2(o_fec_ini, o_fec_fin);
        },

        btn_resetear: function () {

            this.getView().byId("idFechaIni").setValue("");
            this.getView().byId("idFechaFin").setValue("");
            this.getView().byId("idTablaTimeReport").setVisible(true);
            this.getView().byId("idTablaTimeReportDetalle").setVisible(false);
            this.met_obtener_time_report_1();
        },

        fun_estado_horas: function (s_horas) {

            if (s_horas >= 8) {
                return "Horas aceptadas"
            } else {
                return "Horas Insuficientes"
            }
        },

        fun_suma_dias: function (s_fecha_hoy, s_dias) {

            var fecha = s_fecha_hoy;
            fecha.setHours(0, 0, 0, 0);
            var dias = s_dias;
            fecha.setDate(fecha.getDate() + dias);
            return fecha;
        },

        fun_formato_fecha: function (s_fecha) {

            var o_fecha = s_fecha,
                o_dia = o_fecha.getDate(),
                o_mes = o_fecha.getMonth() + 1,
                o_anio = o_fecha.getFullYear();

            if (o_dia < 10) { o_dia = "0" + o_dia } else { o_dia = o_dia };
            if (o_mes < 10) { o_mes = "0" + o_mes } else { o_mes = o_mes };
            if (o_anio < 10) { o_anio = "0" + o_anio } else { o_anio = o_anio };

            o_anio = o_anio.toString();
            o_mes = o_mes.toString();
            o_dia = o_dia.toString();

            return o_anio + "-" + o_mes + "-" + o_dia;
        },

        format_tipo_tarea: function (s_cod) {

            var oModel = this.getView().getModel("myParam");
            let o_list = oModel.getProperty("/oListTipoTarea");

            if (s_cod != null && s_cod != undefined && s_cod != "") {
                var v_obj_buscado = o_list.find(function (item) { return item.COD == s_cod; });
                if (v_obj_buscado) { return v_obj_buscado.DES; }
                else { return ""; }
            } else {
                return "";
            }
        },

        format_cliente: function (s_cod) {

            var oModel = this.getView().getModel("myParam");
            let o_list = oModel.getProperty("/oListCliente");

            if (s_cod != null && s_cod != undefined && s_cod != "") {
                var v_obj_buscado = o_list.find(function (item) { return item.COD == s_cod; });
                if (v_obj_buscado) { return v_obj_buscado.DES; }
                else { return ""; }
            } else {
                return "";
            }
        },

        format_num_ticket: function (s_cod) {

            var oModel = this.getView().getModel("myParam");
            let o_list = oModel.getProperty("/oListNumTicket");

            if (s_cod != null && s_cod != undefined && s_cod != "") {
                var v_obj_buscado = o_list.find(function (item) { return item.COD == s_cod; });
                if (v_obj_buscado) { return v_obj_buscado.DES; }
                else { return ""; }
            } else {
                return "";
            }
        },

        btn_deatlle: function (evt) {

            var oModel = this.getView().getModel("myParam");

            var oItem = evt.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();

            let o_vector = oModel.getProperty("/oListTimeReport1");
            let o_vector_1 = [];
            let o_llave_1 = {};
            let numero_horas = 0;
            if (objeto.FECHA !== "") {
                o_vector.forEach(reg => {
                    if (reg.FECHA.includes(objeto.FECHA)) {
                        o_llave_1 = {};
                        o_llave_1 = reg;
                        o_vector_1.push(o_llave_1);
                        numero_horas = numero_horas + parseFloat(reg.HORAS);
                    }
                });
                o_vector = o_vector_1;
            }
            numero_horas = numero_horas.toFixed(2)

            oModel.setProperty("/numero_horas", numero_horas);
            oModel.setProperty("/oListTimeReportDetalle", o_vector);
            console.log(oModel.getProperty("/oListTimeReportDetalle"));

            this.getView().byId("idTablaTimeReport").setVisible(false);
            this.getView().byId("idTablaTimeReportDetalle").setVisible(true);
        },

        btn_regresar: function () {

            this.getView().byId("idTablaTimeReport").setVisible(true);
            this.getView().byId("idTablaTimeReportDetalle").setVisible(false);
        },

        btn_anadir_tarea: function () {

            var oView = this.getView();
            var that = this;

            if (!this.byId("dialogCrearTarea")) {
                Fragment.load({ id: oView.getId(), name: "nsnew.uisemtick.view.fragments.CrearTarea", controller: this }).then(function (oDialog) {
                    oView.addDependent(oDialog);

                    var oModel = this.getView().getModel("myParam");
                    this.getView().byId("idTicket").setVisible(false);

                    this.byId("dialogCrearTarea").open();
                }.bind(this));
            } else {
                this.byId("dialogCrearTarea").open();
            }
        },

        btn_eliminar: function (oEvent) {

            var oItem = oEvent.getSource();
            var oContext = oItem.getBindingContext("myParam");
            var objeto = oContext.getObject();

            var dialogMensaje = new sap.m.Dialog({
                draggable: true,
                resizable: true,
                contentWidth: "370px",
                title: "Mensaje de confirmación",
                content: [
                    new sap.m.Label({
                        text: "¿Está seguro de eliminar la tarea?",
                        wrapping: true,
                        width: "100%"
                    }),
                    new sap.m.Label({
                        text: "" + objeto.DESCRIPCION + "",
                        wrapping: true,
                        design: "Bold",
                        width: "100%"
                    }),
                ],
                state: "Error",
                type: "Message",
                beginButton: new sap.m.Button({
                    press: function () {
                        dialogMensaje.close();
                        console.log(objeto);

                        var o_fecha_val = this.fun_validar_fecha(objeto.FECHA);
                        if (!o_fecha_val) {
                            MessageToast.show("No se podrá eliminar la tarea ya que fué creada más de una semana");
                            return;
                        }

                        var oModel = this.getView().getModel("myParam");
                        var urlAjax = "RcomTicketsWebQAS/getTR.php";
                        var data = {
                            "METHOD": "D",
                            "ID_TAREA": objeto.ID
                        }
                        BusyIndicator.show(0);
                        this.f_ajax('POST', urlAjax, data, oModel.getProperty("/token"))
                            .then(function (dataRes) {
                                BusyIndicator.hide();
                                MessageToast.show("Registro eliminado exitosamente");
                                this.btn_resetear();
                                dialogMensaje.close();
                            }.bind(this))
                            .catch(function (error) {
                                BusyIndicator.hide();
                                MessageToast.show("Error al eliminar la tarea: " + (error.descripcion || error.message || "Error desconocido"));
                            });
                    }.bind(this),
                    text: "Aceptar"
                }),
                endButton: new sap.m.Button({
                    press: function () {
                        dialogMensaje.close();
                    }.bind(this),
                    text: "Cancelar"
                }),
                afterClose: function () {
                    dialogMensaje.destroy();
                }
            });
            dialogMensaje.open();
        },

        onFormTarea: function () {

            //let o_fecha = this.getView().byId("idFecha").getValue();
            let o_fecha = this.getView().byId("idFecha").getDateValue().toISOString().split("T")[0];
            let o_tipo_tarea = this.getView().byId("idTipoTarea").getSelectedKey();
            let o_cliente = this.getView().byId("idCliente").getSelectedKey();
            let o_num_horas = this.getView().byId("idNumHoras").getValue();
            let o_ticket = this.getView().byId("idTicket").getSelectedKey();
            let o_descripcion = this.getView().byId("idDescripcion").getValue();
            console.log(o_fecha);
            console.log(o_tipo_tarea);
            console.log(o_cliente);
            console.log(o_num_horas);
            console.log(o_ticket);
            console.log(o_descripcion);

            var o_fecha_val = this.fun_validar_fecha(o_fecha);
            if (!o_fecha_val) {
                MessageToast.show("La fecha de creación de la tarea es más de una semana o posterior a la de hoy");
                return;
            }

            if (o_tipo_tarea === "P" || o_tipo_tarea === "O") {
                if (o_fecha.trim() === "" || o_tipo_tarea === "" || o_cliente === "" || o_num_horas.trim() === "" || o_descripcion.trim() === "") {
                    MessageToast.show("Favor de llenar todos los campos.");
                    return;
                }
            } else {
                if (o_fecha.trim() === "" || o_tipo_tarea === "" || o_cliente === "" || o_num_horas.trim() === "" || o_ticket === "" || o_descripcion.trim() === "") {
                    MessageToast.show("Favor de llenar todos los campos.");
                    return;
                }
            }

            var data = {
                "METHOD": "C",
                "FECHA": o_fecha,
                "COD_CLI": o_cliente,
                "TIPO": o_tipo_tarea,
                "NRO_TICKET": this.format_num_ticket(o_ticket),
                "DESC_TAREA": o_descripcion,
                "HORAS": o_num_horas
            };
            var oModel = this.getView().getModel("myParam");
            var urlAjax = "RcomTicketsWebQAS/getTR.php";

            BusyIndicator.show(0);
            this.f_ajax('POST', urlAjax, data, oModel.getProperty("/token"))
                .then(function (dataRes) {
                    BusyIndicator.hide();
                    MessageToast.show("Tarea Creada exitosamente");
                    this.onCancelar('dialogCrearTarea');
                    this.btn_resetear();
                }.bind(this))
                .catch(function (error) {
                    BusyIndicator.hide();
                    MessageToast.show("Error al crear la tarea: " + (error.descripcion || error.message || "Error desconocido"));
                });
        },

        change_tipo_tarea: function (evt) {

            let o_tipo_tarea = evt.getSource().getSelectedKey();
            console.log(o_tipo_tarea);

            if (o_tipo_tarea === "P" || o_tipo_tarea === "O") {
                this.getView().byId("idTicket").setVisible(false);
            } else {
                this.getView().byId("idTicket").setVisible(true);
            }
        },

        change_tipo_cliente: function (evt) {

            var oModel = this.getView().getModel("myParam");

            let o_tipo_cliente = evt.getSource().getSelectedKey();
            console.log(o_tipo_cliente);

            let o_tickets = oModel.getProperty("/oListNumTicket");

            let o_vector = [];
            let o_llave = {};
            o_tickets.forEach(reg => {
                if (reg.CCI === o_tipo_cliente) {
                    o_llave = {};
                    o_llave = reg;
                    o_vector.push(o_llave);
                }
            });

            oModel.setProperty("/oListNumTicket2", o_vector);
        },

        onCancelar: function (idDialog) {
            this.byId(`${idDialog}`).close();
            this.byId(`${idDialog}`).destroy();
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
    });
});