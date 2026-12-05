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

// 1. Estados | Regiões
var format_EstadosRegioes_2 = new ol.format.GeoJSON();
var features_EstadosRegioes_2 = format_EstadosRegioes_2.readFeatures(json_EstadosRegioes_2, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_EstadosRegioes_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EstadosRegioes_2.addFeatures(features_EstadosRegioes_2);
var lyr_EstadosRegioes_2 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_EstadosRegioes_2,
    style: style_EstadosRegioes_2,
    popuplayertitle: 'Estados | Regiões',
    interactive: true,
    title: 'Estados | Regiões<br />' +
        '<span style="display:inline-block;width:11px;height:11px;background:rgba(0,151,167,0.65);border:1px solid #0097A7;margin:0 5px 0 18px;vertical-align:middle;"></span>Sul<br />' +
        '<span style="display:inline-block;width:11px;height:11px;background:rgba(85,139,47,0.65);border:1px solid #558B2F;margin:0 5px 0 18px;vertical-align:middle;"></span>Sudeste<br />' +
        '<span style="display:inline-block;width:11px;height:11px;background:rgba(175,180,43,0.65);border:1px solid #AFB42B;margin:0 5px 0 18px;vertical-align:middle;"></span>Centro-Oeste<br />' +
        '<span style="display:inline-block;width:11px;height:11px;background:rgba(9,113,56,0.65);border:1px solid #097138;margin:0 5px 0 18px;vertical-align:middle;"></span>Norte<br />' +
        '<span style="display:inline-block;width:11px;height:11px;background:rgba(124,179,66,0.65);border:1px solid #7CB342;margin:0 5px 0 18px;vertical-align:middle;"></span>Nordeste'
});

// 2. Unidades Descentralizadas de Reciclagem (UDR)
var format_UnidadesDescentralizadasReciclagem_3 = new ol.format.GeoJSON();
var features_UnidadesDescentralizadasReciclagem_3 = format_UnidadesDescentralizadasReciclagem_3.readFeatures(json_UnidadesDescentralizadasReciclagem_3, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_UnidadesDescentralizadasReciclagem_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UnidadesDescentralizadasReciclagem_3.addFeatures(features_UnidadesDescentralizadasReciclagem_3);
var lyr_UnidadesDescentralizadasReciclagem_3 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_UnidadesDescentralizadasReciclagem_3,
    style: style_UnidadesDescentralizadasReciclagem_3,
    popuplayertitle: 'Unidades Descentralizadas de Reciclagem (UDR)',
    interactive: true,
    title: '<img src="images/icon-1.png" style="width:16px;height:16px;vertical-align:middle;margin-right:4px;" /> Unidades Descentralizadas de Reciclagem (UDR)'
});

// 3. Centrais de Regeneração e Armazenamento (CRA)
var format_CentraisRegeneracaoArmazenamento_4 = new ol.format.GeoJSON();
var features_CentraisRegeneracaoArmazenamento_4 = format_CentraisRegeneracaoArmazenamento_4.readFeatures(json_CentraisRegeneracaoArmazenamento_4, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_CentraisRegeneracaoArmazenamento_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CentraisRegeneracaoArmazenamento_4.addFeatures(features_CentraisRegeneracaoArmazenamento_4);
var lyr_CentraisRegeneracaoArmazenamento_4 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_CentraisRegeneracaoArmazenamento_4,
    style: style_CentraisRegeneracaoArmazenamento_4,
    popuplayertitle: 'Centrais de Regeneração e Armazenamento',
    interactive: true,
    title: '<img src="images/icon-2.png" style="width:16px;height:16px;vertical-align:middle;margin-right:4px;" /> Centrais de Regeneração e Armazenamento'
});

// 4. Manufatura Reversa
var format_ManufaturaReversa_5 = new ol.format.GeoJSON();
var features_ManufaturaReversa_5 = format_ManufaturaReversa_5.readFeatures(json_ManufaturaReversa_5, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_ManufaturaReversa_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ManufaturaReversa_5.addFeatures(features_ManufaturaReversa_5);
var lyr_ManufaturaReversa_5 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_ManufaturaReversa_5,
    style: style_ManufaturaReversa_5,
    popuplayertitle: 'Manufatura Reversa',
    interactive: true,
    title: '<img src="images/icon-3.png" style="width:16px;height:16px;vertical-align:middle;margin-right:4px;" /> Manufatura Reversa'
});

// 5. Incinerador
var format_Incinerador_6 = new ol.format.GeoJSON();
var features_Incinerador_6 = format_Incinerador_6.readFeatures(json_Incinerador_6, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_Incinerador_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Incinerador_6.addFeatures(features_Incinerador_6);
var lyr_Incinerador_6 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_Incinerador_6,
    style: style_Incinerador_6,
    popuplayertitle: 'Incinerador',
    interactive: true,
    title: '<img src="images/icon-4.png" style="width:16px;height:16px;vertical-align:middle;margin-right:4px;" /> Incinerador'
});

lyr_GoogleRoad_0.setVisible(true);
lyr_GoogleSatellite_1.setVisible(false);
lyr_EstadosRegioes_2.setVisible(true);
lyr_UnidadesDescentralizadasReciclagem_3.setVisible(true);
lyr_CentraisRegeneracaoArmazenamento_4.setVisible(true);
lyr_ManufaturaReversa_5.setVisible(true);
lyr_Incinerador_6.setVisible(true);

var layersList = [
    lyr_GoogleRoad_0,
    lyr_GoogleSatellite_1,
    lyr_EstadosRegioes_2,
    lyr_UnidadesDescentralizadasReciclagem_3,
    lyr_CentraisRegeneracaoArmazenamento_4,
    lyr_ManufaturaReversa_5,
    lyr_Incinerador_6
];

// Configuração de Aliases, Imagens e Labels dos Popups (qgis2web)
lyr_EstadosRegioes_2.set('fieldAliases', {'id': 'ID', 'NOME': 'Estado', 'SIGLA_UF': 'UF', 'REGIAO': 'Região', 'CodUF': 'Código IBGE'});
lyr_UnidadesDescentralizadasReciclagem_3.set('fieldAliases', {'id': 'ID', 'NOME': 'Unidade (UDR)', 'ENDEREÇO': 'Endereço', 'UF': 'UF', 'TELEFONE': 'Telefone', 'E-MAIL': 'E-mail'});
lyr_CentraisRegeneracaoArmazenamento_4.set('fieldAliases', {'id': 'ID', 'NOME': 'Central (CRA)', 'ENDEREÇO': 'Endereço', 'UF': 'UF', 'TELEFONE': 'Telefone', 'E-MAIL': 'E-mail', 'SITE': 'Site'});
lyr_ManufaturaReversa_5.set('fieldAliases', {'id': 'ID', 'NOME': 'Unidade', 'ENDEREÇO': 'Endereço', 'UF': 'UF', 'TELEFONE': 'Telefone', 'E-MAIL': 'E-mail', 'SITE': 'Site'});
lyr_Incinerador_6.set('fieldAliases', {'id': 'ID', 'NOME': 'Unidade', 'ENDEREÇO': 'Endereço', 'UF': 'UF', 'TELEFONE': 'Telefone', 'E-MAIL': 'E-mail', 'SITE': 'Site'});

lyr_EstadosRegioes_2.set('fieldImages', {'id': 'Hidden', 'NOME': 'TextEdit', 'SIGLA_UF': 'TextEdit', 'REGIAO': 'TextEdit', 'CodUF': 'TextEdit'});
lyr_UnidadesDescentralizadasReciclagem_3.set('fieldImages', {'id': 'Hidden', 'NOME': 'TextEdit', 'ENDEREÇO': 'TextEdit', 'UF': 'TextEdit', 'TELEFONE': 'TextEdit', 'E-MAIL': 'TextEdit'});
lyr_CentraisRegeneracaoArmazenamento_4.set('fieldImages', {'id': 'Hidden', 'NOME': 'TextEdit', 'ENDEREÇO': 'TextEdit', 'UF': 'TextEdit', 'TELEFONE': 'TextEdit', 'E-MAIL': 'E-mail', 'SITE': 'TextEdit'});
lyr_ManufaturaReversa_5.set('fieldImages', {'id': 'Hidden', 'NOME': 'TextEdit', 'ENDEREÇO': 'TextEdit', 'UF': 'TextEdit', 'TELEFONE': 'TextEdit', 'E-MAIL': 'TextEdit', 'SITE': 'TextEdit'});
lyr_Incinerador_6.set('fieldImages', {'id': 'Hidden', 'NOME': 'TextEdit', 'ENDEREÇO': 'TextEdit', 'UF': 'TestEdit', 'TELEFONE': 'TextEdit', 'E-MAIL': 'TextEdit', 'SITE': 'TextEdit'});

lyr_EstadosRegioes_2.set('fieldLabels', {'id': 'hidden field', 'NOME': 'header label - always visible', 'SIGLA_UF': 'inline label - always visible', 'REGIAO': 'inline label - always visible', 'CodUF': 'inline label - always visible'});
lyr_UnidadesDescentralizadasReciclagem_3.set('fieldLabels', {'id': 'hidden field', 'NOME': 'header label - always visible', 'ENDEREÇO': 'inline label - always visible', 'UF': 'inline label - always visible', 'TELEFONE': 'inline label - always visible', 'E-MAIL': 'inline label - always visible'});
lyr_CentraisRegeneracaoArmazenamento_4.set('fieldLabels', {'id': 'hidden field', 'NOME': 'header label - always visible', 'ENDEREÇO': 'inline label - always visible', 'UF': 'inline label - always visible', 'TELEFONE': 'inline label - always visible', 'E-MAIL': 'inline label - always visible', 'SITE': 'inline label - always visible'});
lyr_ManufaturaReversa_5.set('fieldLabels', {'id': 'hidden field', 'NOME': 'header label - always visible', 'ENDEREÇO': 'inline label - always visible', 'UF': 'inline label - always visible', 'TELEFONE': 'inline label - always visible', 'E-MAIL': 'inline label - always visible', 'SITE': 'inline label - always visible'});
lyr_Incinerador_6.set('fieldLabels', {'id': 'hidden field', 'NOME': 'header label - always visible', 'ENDEREÇO': 'inline label - always visible', 'UF': 'inline label - always visible', 'TELEFONE': 'inline label - always visible', 'E-MAIL': 'inline label - always visible', 'SITE': 'inline label - always visible'});

lyr_Incinerador_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
