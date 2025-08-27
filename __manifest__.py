
# -*- coding: utf-8 -*-
{
    'name': "Disable Export Feature",
    'summary': 'Disable Export Feature',
    'description': "This module helps to Disable/Enable a export feature for a different models.",
    'category': 'Tools',
    'version': '16.0',
    'depends': ['base','contacts','sale_management','product','web'],
    'demo': [],
    'data': [
         'security/security.xml',
    ],
    'assets': {
        'web.assets_backend': [
            'disable_export_feature/static/src/js/disable_export_group.js',

        ],
    },
    'installable': True,
    'application': True,
    'auto_install': False,
}
