ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([116.923382, -0.697295, 117.670553, -0.279385]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_KONTUR_LN_50K_1 = new ol.format.GeoJSON();
var features_KONTUR_LN_50K_1 = format_KONTUR_LN_50K_1.readFeatures(json_KONTUR_LN_50K_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KONTUR_LN_50K_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KONTUR_LN_50K_1.addFeatures(features_KONTUR_LN_50K_1);
var lyr_KONTUR_LN_50K_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KONTUR_LN_50K_1, 
                style: style_KONTUR_LN_50K_1,
                popuplayertitle: 'KONTUR_LN_50K',
                interactive: true,
                title: '<img src="styles/legend/KONTUR_LN_50K_1.png" /> KONTUR_LN_50K'
            });
var format_JALAN_LN_50K_2 = new ol.format.GeoJSON();
var features_JALAN_LN_50K_2 = format_JALAN_LN_50K_2.readFeatures(json_JALAN_LN_50K_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_JALAN_LN_50K_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JALAN_LN_50K_2.addFeatures(features_JALAN_LN_50K_2);
var lyr_JALAN_LN_50K_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JALAN_LN_50K_2, 
                style: style_JALAN_LN_50K_2,
                popuplayertitle: 'JALAN_LN_50K',
                interactive: true,
                title: '<img src="styles/legend/JALAN_LN_50K_2.png" /> JALAN_LN_50K'
            });
var format_TAMBANG_AR_50K_3 = new ol.format.GeoJSON();
var features_TAMBANG_AR_50K_3 = format_TAMBANG_AR_50K_3.readFeatures(json_TAMBANG_AR_50K_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_TAMBANG_AR_50K_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TAMBANG_AR_50K_3.addFeatures(features_TAMBANG_AR_50K_3);
var lyr_TAMBANG_AR_50K_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TAMBANG_AR_50K_3, 
                style: style_TAMBANG_AR_50K_3,
                popuplayertitle: 'TAMBANG_AR_50K',
                interactive: true,
                title: '<img src="styles/legend/TAMBANG_AR_50K_3.png" /> TAMBANG_AR_50K'
            });
var format_datatambang_4 = new ol.format.GeoJSON();
var features_datatambang_4 = format_datatambang_4.readFeatures(json_datatambang_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_datatambang_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_datatambang_4.addFeatures(features_datatambang_4);
var lyr_datatambang_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_datatambang_4, 
                style: style_datatambang_4,
                popuplayertitle: 'datatambang',
                interactive: true,
                title: '<img src="styles/legend/datatambang_4.png" /> datatambang'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_KONTUR_LN_50K_1.setVisible(true);lyr_JALAN_LN_50K_2.setVisible(true);lyr_TAMBANG_AR_50K_3.setVisible(true);lyr_datatambang_4.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_KONTUR_LN_50K_1,lyr_JALAN_LN_50K_2,lyr_TAMBANG_AR_50K_3,lyr_datatambang_4];
lyr_KONTUR_LN_50K_1.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'VALKNT': 'VALKNT', 'TIPKNT': 'TIPKNT', 'IDXKNT': 'IDXKNT', 'FCODE': 'FCODE', 'JNSKNT': 'JNSKNT', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_JALAN_LN_50K_2.set('fieldAliases', {'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_TAMBANG_AR_50K_3.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'TPWTMB': 'TPWTMB', 'FCODE': 'FCODE', 'STSWBT': 'STSWBT', 'ADMIN': 'ADMIN', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'JNSTBG': 'JNSTBG', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_datatambang_4.set('fieldAliases', {'nama': 'nama', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_KONTUR_LN_50K_1.set('fieldImages', {'NAMOBJ': 'TextEdit', 'VALKNT': 'TextEdit', 'TIPKNT': 'TextEdit', 'IDXKNT': 'TextEdit', 'FCODE': 'TextEdit', 'JNSKNT': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_JALAN_LN_50K_2.set('fieldImages', {'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_TAMBANG_AR_50K_3.set('fieldImages', {'NAMOBJ': 'TextEdit', 'TPWTMB': 'TextEdit', 'FCODE': 'TextEdit', 'STSWBT': 'TextEdit', 'ADMIN': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'JNSTBG': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_datatambang_4.set('fieldImages', {'nama': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', });
lyr_KONTUR_LN_50K_1.set('fieldLabels', {'NAMOBJ': 'no label', 'VALKNT': 'no label', 'TIPKNT': 'no label', 'IDXKNT': 'no label', 'FCODE': 'no label', 'JNSKNT': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', });
lyr_JALAN_LN_50K_2.set('fieldLabels', {'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', });
lyr_TAMBANG_AR_50K_3.set('fieldLabels', {'NAMOBJ': 'no label', 'TPWTMB': 'no label', 'FCODE': 'no label', 'STSWBT': 'no label', 'ADMIN': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'JNSTBG': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_datatambang_4.set('fieldLabels', {'nama': 'inline label - always visible', 'latitude': 'no label', 'longitude': 'no label', });
lyr_datatambang_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});