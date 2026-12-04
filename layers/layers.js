ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32630").setExtent([-165555.078921, 1090160.888816, 1471987.229779, 1667131.205185]);
var wms_layers = [];

var format_ADM_Rgion_0 = new ol.format.GeoJSON();
var features_ADM_Rgion_0 = format_ADM_Rgion_0.readFeatures(json_ADM_Rgion_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32630'});
var jsonSource_ADM_Rgion_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADM_Rgion_0.addFeatures(features_ADM_Rgion_0);
var lyr_ADM_Rgion_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADM_Rgion_0, 
                style: style_ADM_Rgion_0,
                popuplayertitle: 'ADM_Région',
                interactive: true,
                title: '<img src="styles/legend/ADM_Rgion_0.png" /> ADM_Région'
            });

        var lyr_GoogleMaps_1 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_Secteur_activits_region_2 = new ol.format.GeoJSON();
var features_Secteur_activits_region_2 = format_Secteur_activits_region_2.readFeatures(json_Secteur_activits_region_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32630'});
var jsonSource_Secteur_activits_region_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Secteur_activits_region_2.addFeatures(features_Secteur_activits_region_2);
var lyr_Secteur_activits_region_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Secteur_activits_region_2, 
                style: style_Secteur_activits_region_2,
                popuplayertitle: 'Secteur_activités_region',
                interactive: true,
    title: 'Secteur_activités_region<br />\
    <img src="styles/legend/Secteur_activits_region_2_0.png" /> Agriculture<br />\
    <img src="styles/legend/Secteur_activits_region_2_1.png" /> Commerce<br />\
    <img src="styles/legend/Secteur_activits_region_2_2.png" /> Elevage<br />\
    <img src="styles/legend/Secteur_activits_region_2_3.png" /> <br />' });

lyr_ADM_Rgion_0.setVisible(true);lyr_GoogleMaps_1.setVisible(true);lyr_Secteur_activits_region_2.setVisible(true);
var layersList = [lyr_ADM_Rgion_0,lyr_GoogleMaps_1,lyr_Secteur_activits_region_2];
lyr_ADM_Rgion_0.set('fieldAliases', {'Nom': 'Nom', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Secteur_activits_region_2.set('fieldAliases', {'Nom': 'Nom', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'sect_activ': 'sect_activ', });
lyr_ADM_Rgion_0.set('fieldImages', {'Nom': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Secteur_activits_region_2.set('fieldImages', {'Nom': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'sect_activ': 'ValueMap', });
lyr_ADM_Rgion_0.set('fieldLabels', {'Nom': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Secteur_activits_region_2.set('fieldLabels', {'Nom': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'sect_activ': 'no label', });
lyr_Secteur_activits_region_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});