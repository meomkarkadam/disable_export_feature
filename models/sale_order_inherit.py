from cffi import api
from odoo import fields, models

class SaleOrderInherit(models.Model):
    _inherit = 'sale.order'



    def hide_buttons(self):
        print("fjjjjjjjjjj")
        """This function contains a query  that detects which all options want
        to hide, in which model,and to which user groups"""
        # sale_order_rec = self.sudo().search_read([], [])
        # for dic in sale_order_rec:
        #     model = self.env['ir.actions.server'].sudo().browse(dic['model_id'][0]).model
        #     print("djjjjjjjjjjjj",model)
        #     group_name = self.env['ir.model.data'].sudo().search([
        #         ('model', '=', 'res.groups'),
        #         ('res_id', '=', dic['groups_id'][0])
        #     ]).name
        #
        #     module_name = self.env['ir.model.data'].sudo().search([
        #         ('model', '=', 'res.groups'),
        #         ('res_id', '=', dic['groups_id'][0])
        #     ]).module
        #     dic.update({
        #         'model': model,
        #         'group_name': group_name,
        #         'module': module_name
        #     })
        # return sale_order_rec