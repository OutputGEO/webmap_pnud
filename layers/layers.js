ol.proj.proj4.register(proj4);
ol.proj.get("EPSG:4326").setExtent([-180, -90, 180, 90]);

var wms_layers = [];

var lyr_GoogleRoad_0 = new ol.layer.Tile({
    'title': 'Mapa base de vias (Google Road)',
    'type': 'base',
    'opacity': 1.000000,
    source: new ol.source.XYZ({
        attributions: 'Map data © Google',
        url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
    })
});

var lyr_GoogleSatellite_1 = new ol.layer.Tile({
    'title': 'Mapa base de terreno (Google Satellite)',
    'type': 'base',
    'opacity': 1.000000,
    source: new ol.source.XYZ({
        attributions: 'Imagery © Google',
        url: 'https://mt1.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}'
    })
});

// 1. Estados | Regiões (usa json_GrandesRegies_2 já existente no seu repositório)
var format_GrandesRegies_2 = new ol.format.GeoJSON();
var features_GrandesRegies_2 = format_GrandesRegies_2.readFeatures(json_GrandesRegies_2, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_GrandesRegies_2 = new ol.source.Vector({
    attributions: ' '
});
jsonSource_GrandesRegies_2.addFeatures(features_GrandesRegies_2);
var lyr_GrandesRegies_2 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_GrandesRegies_2,
    style: style_GrandesRegies_2,
    popuplayertitle: 'Estados | Regiões',
    interactive: true,
    title: 'Estados | Regiões<br />' +
        '<span style="display:inline-block;width:11px;height:11px;background:rgba(123,188,102,0.75);border:1px solid #4d9221;margin:0 5px 0 18px;vertical-align:middle;"></span>Sul<br />' +
        '<span style="display:inline-block;width:11px;height:11px;background:rgba(172,230,115,0.75);border:1px solid #7fbc41;margin:0 5px 0 18px;vertical-align:middle;"></span>Sudeste<br />' +
        '<span style="display:inline-block;width:11px;height:11px;background:rgba(93,179,104,0.75);border:1px solid #276419;margin:0 5px 0 18px;vertical-align:middle;"></span>Centro-Oeste<br />' +
        '<span style="display:inline-block;width:11px;height:11px;background:rgba(136,185,81,0.75);border:1px solid #4d9221;margin:0 5px 0 18px;vertical-align:middle;"></span>Norte<br />' +
        '<span style="display:inline-block;width:11px;height:11px;background:rgba(44,140,73,0.75);border:1px solid #00441b;margin:0 5px 0 18px;vertical-align:middle;"></span>Nordeste'
});

// 2. Unidades Descentralizadas de Reciclagem (UDR)
var format_UnidadesdescentralizadasdereciclagemUDR_3 = new ol.format.GeoJSON();
var features_UnidadesdescentralizadasdereciclagemUDR_3 = format_UnidadesdescentralizadasdereciclagemUDR_3.readFeatures(json_UnidadesdescentralizadasdereciclagemUDR_3, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_UnidadesdescentralizadasdereciclagemUDR_3 = new ol.source.Vector({
    attributions: ' '
});
jsonSource_UnidadesdescentralizadasdereciclagemUDR_3.addFeatures(features_UnidadesdescentralizadasdereciclagemUDR_3);
var cluster_UnidadesdescentralizadasdereciclagemUDR_3 = new ol.source.Cluster({
    distance: 10,
    source: jsonSource_UnidadesdescentralizadasdereciclagemUDR_3
});
var lyr_UnidadesdescentralizadasdereciclagemUDR_3 = new ol.layer.Vector({
    declutter: false,
    source: cluster_UnidadesdescentralizadasdereciclagemUDR_3,
    style: style_UnidadesdescentralizadasdereciclagemUDR_3,
    popuplayertitle: 'Unidades Descentralizadas de Reciclagem (UDR)',
    interactive: true,
    title: '<img src="styles/legend/UnidadesdescentralizadasdereciclagemUDR_3.png" style="width:15px;height:15px;vertical-align:middle;margin-right:4px;" /> Unidades Descentralizadas de Reciclagem (UDR)'
});

// 3. Centrais de Regeneração e Armazenamento (CRA)
var format_CentraisderegeneraoearmazenamentoCRA_4 = new ol.format.GeoJSON();
var features_CentraisderegeneraoearmazenamentoCRA_4 = format_CentraisderegeneraoearmazenamentoCRA_4.readFeatures(json_CentraisderegeneraoearmazenamentoCRA_4, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_CentraisderegeneraoearmazenamentoCRA_4 = new ol.source.Vector({
    attributions: ' '
});
jsonSource_CentraisderegeneraoearmazenamentoCRA_4.addFeatures(features_CentraisderegeneraoearmazenamentoCRA_4);
var cluster_CentraisderegeneraoearmazenamentoCRA_4 = new ol.source.Cluster({
    distance: 10,
    source: jsonSource_CentraisderegeneraoearmazenamentoCRA_4
});
var lyr_CentraisderegeneraoearmazenamentoCRA_4 = new ol.layer.Vector({
    declutter: false,
    source: cluster_CentraisderegeneraoearmazenamentoCRA_4,
    style: style_CentraisderegeneraoearmazenamentoCRA_4,
    popuplayertitle: 'Centrais de Regeneração e Armazenamento',
    interactive: true,
    title: '<img src="styles/legend/CentraisderegeneraoearmazenamentoCRA_4.png" style="width:15px;height:15px;vertical-align:middle;margin-right:4px;" /> Centrais de Regeneração e Armazenamento'
});

// 4. Manufatura Reversa
var format_ManufaturaReversa_5 = new ol.format.GeoJSON();
var features_ManufaturaReversa_5 = format_ManufaturaReversa_5.readFeatures(json_ManufaturaReversa_5, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_ManufaturaReversa_5 = new ol.source.Vector({
    attributions: ' '
});
jsonSource_ManufaturaReversa_5.addFeatures(features_ManufaturaReversa_5);
var lyr_ManufaturaReversa_5 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_ManufaturaReversa_5,
    style: style_ManufaturaReversa_5,
    popuplayertitle: 'Manufatura Reversa',
    interactive: true,
    title: '<span style="display:inline-block;width:13px;height:13px;border-radius:50%;border:2px solid #222;background:#fff;text-align:center;line-height:11px;font-size:9px;margin-right:4px;vertical-align:middle;">▦</span> Manufatura Reversa'
});

// 5. Incinerador
var format_Incinerador_6 = new ol.format.GeoJSON();
var features_Incinerador_6 = format_Incinerador_6.readFeatures(json_Incinerador_6, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_Incinerador_6 = new ol.source.Vector({
    attributions: ' '
});
jsonSource_Incinerador_6.addFeatures(features_Incinerador_6);
var lyr_Incinerador_6 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_Incinerador_6,
    style: style_Incinerador_6,
    popuplayertitle: 'Incinerador',
    interactive: true,
    title: '<span style="display:inline-block;width:13px;height:13px;border-radius:50%;border:2px solid #222;background:#fff;text-align:center;line-height:11px;font-size:9px;margin-right:4px;vertical-align:middle;">🏭</span> Incinerador'
});

lyr_GoogleRoad_0.setVisible(true);
lyr_GoogleSatellite_1.setVisible(false);
lyr_GrandesRegies_2.setVisible(true);
lyr_UnidadesdescentralizadasdereciclagemUDR_3.setVisible(true);
lyr_CentraisderegeneraoearmazenamentoCRA_4.setVisible(true);
lyr_ManufaturaReversa_5.setVisible(true);
lyr_Incinerador_6.setVisible(true);

var layersList = [
    lyr_GoogleRoad_0,
    lyr_GoogleSatellite_1,
    lyr_GrandesRegies_2,
    lyr_UnidadesdescentralizadasdereciclagemUDR_3,
    lyr_CentraisderegeneraoearmazenamentoCRA_4,
    lyr_ManufaturaReversa_5,
    lyr_Incinerador_6
];

// Aliases, Imagens e Labels dos Popups
lyr_GrandesRegies_2.set('fieldAliases', {'ID': 'ID', 'NOME1': 'Região', 'NOME2': 'Região (Maiúsculo)', 'SIGLA': 'Sigla'});
lyr_UnidadesdescentralizadasdereciclagemUDR_3.set('fieldAliases', {'id': 'ID', 'nome': 'Município', 'NOME': 'Unidade (UDR)', 'ENDEREÇO': 'Endereço', 'UF': 'UF', 'TELEFONE': 'Telefone', 'E-MAIL': 'E-mail', 'TIPO': 'Tipo'});
lyr_CentraisderegeneraoearmazenamentoCRA_4.set('fieldAliases', {'id': 'ID', 'nome': 'Município', 'NOME': 'Central (CRA)', 'ENDEREÇO': 'Endereço', 'UF': 'UF', 'TELEFONE': 'Telefone', 'E-MAIL': 'E-mail', 'SITE': 'Site', 'TIPO': 'Tipo'});
lyr_ManufaturaReversa_5.set('fieldAliases', {'id': 'ID', 'NOME': 'Unidade', 'ENDEREÇO': 'Endereço', 'UF': 'UF', 'TELEFONE': 'Telefone', 'E-MAIL': 'E-mail', 'SITE': 'Site'});
lyr_Incinerador_6.set('fieldAliases', {'id': 'ID', 'NOME': 'Unidade', 'ENDEREÇO': 'Endereço', 'UF': 'UF', 'TELEFONE': 'Telefone', 'E-MAIL': 'E-mail', 'SITE': 'Site'});

lyr_GrandesRegies_2.set('fieldImages', {'ID': 'Hidden', 'NOME1': 'TextEdit', 'NOME2': 'Hidden', 'SIGLA': 'TextEdit'});
lyr_UnidadesdescentralizadasdereciclagemUDR_3.set('fieldImages', {'id': 'Hidden', 'nome': 'TextEdit', 'NOME': 'TextEdit', 'ENDEREÇO': 'TextEdit', 'UF': 'TextEdit', 'TELEFONE': 'TextEdit', 'E-MAIL': 'TextEdit', 'TIPO': 'TextEdit'});
lyr_CentraisderegeneraoearmazenamentoCRA_4.set('fieldImages', {'id': 'Hidden', 'nome': 'TextEdit', 'NOME': 'TextEdit', 'ENDEREÇO': 'TextEdit', 'UF': 'TextEdit', 'TELEFONE': 'TextEdit', 'E-MAIL': 'TextEdit', 'SITE': 'TextEdit', 'TIPO': 'TextEdit'});
lyr_ManufaturaReversa_5.set('fieldImages', {'id': 'Hidden', 'NOME': 'TextEdit', 'ENDEREÇO': 'TextEdit', 'UF': 'TextEdit', 'TELEFONE': 'TextEdit', 'E-MAIL': 'TextEdit', 'SITE': 'TextEdit'});
lyr_Incinerador_6.set('fieldImages', {'id': 'Hidden', 'NOME': 'TextEdit', 'ENDEREÇO': 'TextEdit', 'UF': 'TextEdit', 'TELEFONE': 'TextEdit', 'E-MAIL': 'TextEdit', 'SITE': 'TextEdit'});

lyr_GrandesRegies_2.set('fieldLabels', {'ID': 'hidden field', 'NOME1': 'header label', 'NOME2': 'hidden field', 'SIGLA': 'inline label'});
lyr_UnidadesdescentralizadasdereciclagemUDR_3.set('fieldLabels', {'id': 'hidden field', 'nome': 'header label', 'NOME': 'header label', 'ENDEREÇO': 'inline label', 'UF': 'inline label', 'TELEFONE': 'inline label', 'E-MAIL': 'inline label', 'TIPO': 'inline label'});
lyr_CentraisderegeneraoearmazenamentoCRA_4.set('fieldLabels', {'id': 'hidden field', 'nome': 'header label', 'NOME': 'header label', 'ENDEREÇO': 'inline label', 'UF': 'inline label', 'TELEFONE': 'inline label', 'E-MAIL': 'inline label', 'SITE': 'inline label', 'TIPO': 'inline label'});
lyr_ManufaturaReversa_5.set('fieldLabels', {'id': 'hidden field', 'NOME': 'header label', 'ENDEREÇO': 'inline label', 'UF': 'inline label', 'TELEFONE': 'inline label', 'E-MAIL': 'inline label', 'SITE': 'inline label'});
lyr_Incinerador_6.set('fieldLabels', {'id': 'hidden field', 'NOME': 'header label', 'ENDEREÇO': 'inline label', 'UF': 'inline label', 'TELEFONE': 'inline label', 'E-MAIL': 'inline label', 'SITE': 'inline label'});
