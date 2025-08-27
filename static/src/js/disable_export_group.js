odoo.define('disable_export_feature.disable_export_group', function (require) {
    "use strict";

    console.log('disable_export_group.js loaded')
    var ListController = require('web.ListController');
    var session = require('web.session');
    var core = require('web.core');
    var _t = core._t;

    ListController.include({
        willStart: function () {
            console.log("================consoleconsoleconsoleconsole====")
            var self = this;
            var def = self._super.apply(self, arguments)

            if (this.modelName == 'sale.order') {
            var def1 = self.getSession().user_has_group('disable_export_feature.group_sale_order').then(function (has_export_group) {
                self.isExportEnable = has_export_group;
            });
            }
            console.log("def1========================", def1)

            if (this.modelName == 'res.partner') {
            var def2 = self.getSession().user_has_group('disable_export_feature.group_partner').then(function (has_export_group) {
                self.isExportEnable = has_export_group;
            });
            }
            console.log("def2========================", def2)

            if (this.modelName == 'product.product') {
            var def3 = self.getSession().user_has_group('disable_export_feature.group_product_product').then(function (has_export_group) {
                self.isExportEnable = has_export_group;
            });
            }
            console.log("def3========================", def3)

            if (this.modelName == 'product.template') {
            var def4 = self.getSession().user_has_group('disable_export_feature.group_product_product').then(function (has_export_group) {
                self.isExportEnable = has_export_group;
            });
            }
            console.log("def4========================", def4)

        return Promise.all([def,def1,def2,def3,def4]);
        },

////        /**
////         * Display the sidebar (the 'action' menu in the control panel) if we have
////         * some selected records.
////         */
        _toggleSidebar: function () {
            var self = this
            this._super.apply(this, arguments);
            if (this.sidebar && this.mode === 'readonly') {
                if (!this.has_export_group) {
                    this.sidebar.items.other = _.reject(this.sidebar.items.other, function (item) {
                        return item.label === 'Export';
                    });
                }
                this.sidebar.items.other;
            }
        },
    });
});

