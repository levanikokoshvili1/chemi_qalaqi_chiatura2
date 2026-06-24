var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var lyr_gza_1 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "http://localhost:8080/geoserver/ows",
                              attributions: ' ',
                              params: {
                                "LAYERS": "chiatura_work:gza",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'gza',
                            popuplayertitle: 'gza',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_gza_1, 0]);
var lyr_saxlebi_2 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "http://localhost:8080/geoserver/ows",
                              attributions: ' ',
                              params: {
                                "LAYERS": "chiatura_work:saxlebi",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'saxlebi',
                            popuplayertitle: 'saxlebi',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_saxlebi_2, 0]);
var lyr_stadioni_polygoni_3 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "http://localhost:8080/geoserver/ows",
                              attributions: ' ',
                              params: {
                                "LAYERS": "chiatura_work:stadioni_polygoni",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'stadioni_polygoni',
                            popuplayertitle: 'stadioni_polygoni',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_stadioni_polygoni_3, 0]);
var format_nakveti_gvarit_4 = new ol.format.GeoJSON();
var features_nakveti_gvarit_4 = format_nakveti_gvarit_4.readFeatures(json_nakveti_gvarit_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_nakveti_gvarit_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_nakveti_gvarit_4.addFeatures(features_nakveti_gvarit_4);
var lyr_nakveti_gvarit_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_nakveti_gvarit_4, 
                style: style_nakveti_gvarit_4,
                popuplayertitle: 'nakveti_gvarit',
                interactive: true,
    title: 'nakveti_gvarit<br />\
    <img src="styles/legend/nakveti_gvarit_4_0.png" /> bekauri<br />\
    <img src="styles/legend/nakveti_gvarit_4_1.png" /> chakhvadze<br />\
    <img src="styles/legend/nakveti_gvarit_4_2.png" /> chiabrishvili<br />\
    <img src="styles/legend/nakveti_gvarit_4_3.png" /> fircxalava<br />\
    <img src="styles/legend/nakveti_gvarit_4_4.png" /> garsevanishvili<br />\
    <img src="styles/legend/nakveti_gvarit_4_5.png" /> gotadze<br />\
    <img src="styles/legend/nakveti_gvarit_4_6.png" /> kartozia<br />\
    <img src="styles/legend/nakveti_gvarit_4_7.png" /> katsitadze<br />\
    <img src="styles/legend/nakveti_gvarit_4_8.png" /> kintsurashvili<br />\
    <img src="styles/legend/nakveti_gvarit_4_9.png" /> kobakhidze<br />\
    <img src="styles/legend/nakveti_gvarit_4_10.png" /> nadibaidze<br />\
    <img src="styles/legend/nakveti_gvarit_4_11.png" /> nodia<br />\
    <img src="styles/legend/nakveti_gvarit_4_12.png" /> odeladze<br />\
    <img src="styles/legend/nakveti_gvarit_4_13.png" /> peranidze<br />\
    <img src="styles/legend/nakveti_gvarit_4_14.png" /> qoqoshvili<br />\
    <img src="styles/legend/nakveti_gvarit_4_15.png" /> vachadze<br />\
    <img src="styles/legend/nakveti_gvarit_4_16.png" /> <br />' });
var format_sadguri_5 = new ol.format.GeoJSON();
var features_sadguri_5 = format_sadguri_5.readFeatures(json_sadguri_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sadguri_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sadguri_5.addFeatures(features_sadguri_5);
var lyr_sadguri_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sadguri_5, 
                style: style_sadguri_5,
                popuplayertitle: 'sadguri',
                interactive: true,
                title: '<img src="styles/legend/sadguri_5.png" /> sadguri'
            });
var format_skola_6 = new ol.format.GeoJSON();
var features_skola_6 = format_skola_6.readFeatures(json_skola_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_skola_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_skola_6.addFeatures(features_skola_6);
var lyr_skola_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_skola_6, 
                style: style_skola_6,
                popuplayertitle: 'skola',
                interactive: true,
                title: '<img src="styles/legend/skola_6.png" /> skola'
            });
var format_stadioni_point_7 = new ol.format.GeoJSON();
var features_stadioni_point_7 = format_stadioni_point_7.readFeatures(json_stadioni_point_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_stadioni_point_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_stadioni_point_7.addFeatures(features_stadioni_point_7);
var lyr_stadioni_point_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_stadioni_point_7, 
                style: style_stadioni_point_7,
                popuplayertitle: 'stadioni_point',
                interactive: true,
                title: '<img src="styles/legend/stadioni_point_7.png" /> stadioni_point'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_gza_1.setVisible(true);lyr_saxlebi_2.setVisible(true);lyr_stadioni_polygoni_3.setVisible(true);lyr_nakveti_gvarit_4.setVisible(true);lyr_sadguri_5.setVisible(true);lyr_skola_6.setVisible(true);lyr_stadioni_point_7.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_gza_1,lyr_saxlebi_2,lyr_stadioni_polygoni_3,lyr_nakveti_gvarit_4,lyr_sadguri_5,lyr_skola_6,lyr_stadioni_point_7];
lyr_nakveti_gvarit_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'saxeli': 'saxeli', 'gvari': 'gvari', 'piradi': 'piradi', 'el_energia': 'el_energia', 'area_wgs': 'area_wgs', 'area_utm': 'area_utm', 'perimtetri_wgs': 'perimtetri_wgs', 'perimetri_utm': 'perimetri_utm', 'edit': 'edit', 'redaqtireba': 'redaqtireba', });
lyr_sadguri_5.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_skola_6.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'skolis_saxeli': 'skolis_saxeli', });
lyr_stadioni_point_7.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_nakveti_gvarit_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'saxeli': 'TextEdit', 'gvari': 'TextEdit', 'piradi': 'Range', 'el_energia': '', 'area_wgs': '', 'area_utm': '', 'perimtetri_wgs': '', 'perimetri_utm': '', 'edit': '', 'redaqtireba': '', });
lyr_sadguri_5.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', });
lyr_skola_6.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'skolis_saxeli': 'TextEdit', });
lyr_stadioni_point_7.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', });
lyr_nakveti_gvarit_4.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'saxeli': 'inline label - always visible', 'gvari': 'inline label - always visible', 'piradi': 'inline label - always visible', 'el_energia': 'inline label - visible with data', 'area_wgs': 'inline label - always visible', 'area_utm': 'inline label - always visible', 'perimtetri_wgs': 'inline label - always visible', 'perimetri_utm': 'inline label - always visible', 'edit': 'inline label - always visible', 'redaqtireba': 'inline label - always visible', });
lyr_sadguri_5.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_skola_6.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'skolis_saxeli': 'hidden field', });
lyr_stadioni_point_7.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', });
lyr_stadioni_point_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});