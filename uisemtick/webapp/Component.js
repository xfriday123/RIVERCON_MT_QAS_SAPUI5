document.onmousemove = reset;
document.onkeypress = reset;
this.valor;

// jQuery.sap.declare("com.spyvee.Component");

// (function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
//     (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
//     m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
// })(window,document,'script','//www.google-analytics.com/analytics.js','ga');

// ga('create', 'UA--', 'auto');


function reset() {
    clearTimeout(this.valor);
    this.valor = setTimeout(function () {
        window.location.replace('./logout');
        var dialog = new sap.m.Dialog({
            title: "Tiempo de sesión terminado ",
            type: "Message",
            state: "Warning",
            icon: "sap-icon://fob-watch",
            content: new sap.m.Text({
                text: "Se ha cerrado la sesión debido a que se ha superado el tiempo de inactividad.",
                wrapping: true
            }),
            beginButton: new sap.m.Button({
                text: "Aceptar",
                press: function () {
                    // sap.m.URLHelper.redirect("./index.html", false);
                    window.location.replace('./logout');
                    dialog.close();
                }
            }).addStyleClass("btnGen"),
            afterClose: function () {
                dialog.destroy();
            }
        });
        dialog.open();
    }.bind(this), 600000);
}
sap.ui.define([
        "sap/ui/core/UIComponent",
        "sap/ui/Device",
        "nsnew/uisemtick/model/models"
    ],
    function (UIComponent, Device, models) {
        "use strict";

        return UIComponent.extend("nsnew.uisemtick.Component", {
            metadata: {
                manifest: "json"
            },

            /**
             * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
             * @public
             * @override
             */
            init: function () {
                // call the base component's init function
                UIComponent.prototype.init.apply(this, arguments);
                // enable routing
                this.getRouter().initialize();
                sap.ui.getCore().getConfiguration().setLanguage("ES");
                this.setModel(models.createDeviceModel(), "device");
                var oData = {     
                    "T_CLI": [],       
                    "T_EST_SOL": [
                        {"id": "C", "descripcion": "Creado"}, 
                        {"id": "A", "descripcion": "Con Anticipo"}, 
                        {"id": "G", "descripcion": "Con Liquidación"}, 
                        //{"id": "X", "descripcion": "Liquidado"}, 
                        {"id": "X", "descripcion": "Concluido"}, 
                        {"id": "B", "descripcion": "Borrado"},
                        {"id": "C,A,G,X,B", "descripcion": "Todos"}
                    ],
                    "T_EST_ORD": [
                        {"id": "C", "descripcion": "Creado"}, 
                        {"id": "L", "descripcion": "Liberado"}, 
                        {"id": "R", "descripcion": "Rechazado"}, 
                        {"id": "G", "descripcion": "Con liquidación"}, 
                        {"id": "X", "descripcion": "Liquidado"},
                        {"id": "P", "descripcion": "Aprob.Smart"}, 
                        {"id": "B", "descripcion": "Borrado"},
                        {"id": "T", "descripcion": "Todos"}
                    ],
                    "T_EST_LIQ": [
                        {"id": "C", "descripcion": "Creado"}, 
                        {"id": "G", "descripcion": "Guardado Localmente"}, 
                        {"id": "V", "descripcion": "Guardado para verificación"}, 
                        {"id": "X", "descripcion": "Liquidado"}, 
                        {"id": "R", "descripcion": "Rechazado"},
                        {"id": "B", "descripcion": "Borrado"},
                        {"id": "T", "descripcion": "Todos"}
                    ],
                    "T_EST_GTO": [
                        {"id": "C", "descripcion": "Creado"}, 
                        {"id": "B", "descripcion": "Borrado"},
                        {"id": "R", "descripcion": "Rechazado"},
                        {"id": "V", "descripcion": "Guardado para verificación"}, 
                        {"id": "P", "descripcion": "Contabilizado preliminar"}, 
                        {"id": "A", "descripcion": "Contabilizado"}, 
                        {"id": "T", "descripcion": "Todos"}
                    ],
                    "T_TIPO_SOLICITUD": [
                        {"id": "ERE", "descripcion": "Entregas a rendir"}, 
                        {"id": "REE", "descripcion": "Reembolso"}, 
                        {"id": "CCH", "descripcion": "Caja chica"}, 
                    ],
                    "T_NOMBRE_USUARIO": [
                        {"id": "jclira", "descripcion": "Cesar Lira"}, 
                        {"id": "nlira", "descripcion": "Nilo Lira"}, 
                        {"id": "grios", "descripcion": "German Rios"}, 
                        {"id": "fsoto", "descripcion": "Franklin Soto"}, 
                        {"id": "adlira", "descripcion": "Dayana Lira"}, 
                        {"id": "E", "descripcion": "Usuario E"}, 
                    ],
                    "REGEX_COMPROBANTE" : "/^[A-Za-z0-9]{4}-[A-Za-z0-9]{8}$/",
                    "sol_field1": {"descripcion": "Orden de Transporte", "ind_active_visible": true},  //activado para sociedad La calera
                };
                var oModel = new sap.ui.model.json.JSONModel(oData);
                this.setModel(oModel, "myParam");           
                
                
                
            }
        });
    }
);