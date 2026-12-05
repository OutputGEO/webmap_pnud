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
var jsonSource_EstadosRegioes_2 = new ol.source.Vector({ attributions: ' ' });
jsonSource_EstadosRegioes_2.addFeatures(features_EstadosRegioes_2);
var lyr_EstadosRegioes_2 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_EstadosRegioes_2,
    style: style_EstadosRegioes_2,
    popuplayertitle: 'Estados | Regiões',
    interactive: true,
    title: 'Estados | Regiões'
});

// 2. Unidades Descentralizadas de Reciclagem (UDR) - Variável correta do KML original
var format_UnidadesdescentralizadasdereciclagemUDR_3 = new ol.format.GeoJSON();
var features_UnidadesdescentralizadasdereciclagemUDR_3 = format_UnidadesdescentralizadasdereciclagemUDR_3.readFeatures(json_UnidadesdescentralizadasdereciclagemUDR_3, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_UnidadesdescentralizadasdereciclagemUDR_3 = new ol.source.Vector({ attributions: ' ' });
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
    title: 'Unidades Descentralizadas de Reciclagem (UDR)'
});

// 3. Centrais de Regeneração e Armazenamento (CRA) - Variável correta do KML original
var format_CentraisderegeneraoearmazenamentoCRA_4 = new ol.format.GeoJSON();
var features_CentraisderegeneraoearmazenamentoCRA_4 = format_CentraisderegeneraoearmazenamentoCRA_4.readFeatures(json_CentraisderegeneraoearmazenamentoCRA_4, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_CentraisderegeneraoearmazenamentoCRA_4 = new ol.source.Vector({ attributions: ' ' });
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
    title: 'Centrais de Regeneração e Armazenamento'
});

// 4. Manufatura Reversa
var format_ManufaturaReversa_5 = new ol.format.GeoJSON();
var features_ManufaturaReversa_5 = format_ManufaturaReversa_5.readFeatures(json_ManufaturaReversa_5, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_ManufaturaReversa_5 = new ol.source.Vector({ attributions: ' ' });
jsonSource_ManufaturaReversa_5.addFeatures(features_ManufaturaReversa_5);
var lyr_ManufaturaReversa_5 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_ManufaturaReversa_5,
    style: style_ManufaturaReversa_5,
    popuplayertitle: 'Manufatura Reversa',
    interactive: true,
    title: 'Manufatura Reversa'
});

// 5. Incinerador
var format_Incinerador_6 = new ol.format.GeoJSON();
var features_Incinerador_6 = format_Incinerador_6.readFeatures(json_Incinerador_6, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_Incinerador_6 = new ol.source.Vector({ attributions: ' ' });
jsonSource_Incinerador_6.addFeatures(features_Incinerador_6);
var lyr_Incinerador_6 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_Incinerador_6,
    style: style_Incinerador_6,
    popuplayertitle: 'Incinerador',
    interactive: true,
    title: 'Incinerador'
});

lyr_GoogleRoad_0.setVisible(true);
lyr_GoogleSatellite_1.setVisible(false);
lyr_EstadosRegioes_2.setVisible(true);
lyr_UnidadesdescentralizadasdereciclagemUDR_3.setVisible(true);
lyr_CentraisderegeneraoearmazenamentoCRA_4.setVisible(true);
lyr_ManufaturaReversa_5.setVisible(true);
lyr_Incinerador_6.setVisible(true);

var layersList = [
    lyr_GoogleRoad_0,
    lyr_GoogleSatellite_1,
    lyr_EstadosRegioes_2,
    lyr_UnidadesdescentralizadasdereciclagemUDR_3,
    lyr_CentraisderegeneraoearmazenamentoCRA_4,
    lyr_ManufaturaReversa_5,
    lyr_Incinerador_6
];

// Configuração de Aliases e Propriedades para os popups
lyr_EstadosRegioes_2.set('fieldAliases', {'ID': 'ID', 'NOME': 'Estado', 'SIGLA_UF': 'UF', 'REGIAO': 'Região', 'CodUF': 'Código IBGE'});
lyr_UnidadesdescentralizadasdereciclagemUDR_3.set('fieldAliases', {'id': 'ID', 'NOME': 'Unidade (UDR)', 'ENDEREÇO': 'Endereço', 'UF': 'UF', 'TELEFONE': 'Telefone', 'E-MAIL': 'E-mail'});
lyr_CentraisderegeneraoearmazenamentoCRA_4.set('fieldAliases', {'id': 'ID', 'NOME': 'Central (CRA)', 'ENDEREÇO': 'Endereço', 'UF': 'UF', 'TELEFONE': 'Telefone', 'E-MAIL': 'E-mail', 'SITE': 'Site'});
lyr_ManufaturaReversa_5.set('fieldAliases', {'id': 'ID', 'NOME': 'Unidade', 'ENDEREÇO': 'Endereço', 'UF': 'UF', 'TELEFONE': 'Telefone', 'E-MAIL': 'E-mail', 'SITE': 'Site'});
lyr_Incinerador_6.set('fieldAliases', {'id': 'ID', 'NOME': 'Unidade', 'ENDEREÇO': 'Endereço', 'UF': 'UF', 'TELEFONE': 'Telefone', 'E-MAIL': 'E-mail', 'SITE': 'Site'});

lyr_EstadosRegioes_2.set('fieldImages', {'ID': 'Hidden', 'NOME': 'TextEdit', 'SIGLA_UF': 'TextEdit', 'REGIAO': 'TextEdit', 'CodUF': 'TextEdit'});
lyr_UnidadesdescentralizadasdereciclagemUDR_3.set('fieldImages', {'id': 'Hidden', 'NOME': 'TextEdit', 'ENDEREÇO': 'TextEdit', 'UF': 'TextEdit', 'TELEFONE': 'TextEdit', 'E-MAIL': 'TextEdit'});
lyr_CentraisderegeneraoearmazenamentoCRA_4.set('fieldImages', {'id': 'Hidden', 'NOME': 'TextEdit', 'ENDEREÇO': 'TextEdit', 'UF': 'TextEdit', 'TELEFONE': 'TextEdit', 'E-MAIL': 'E-mail', 'SITE': 'TextEdit'});
lyr_ManufaturaReversa_5.set('fieldImages', {'id': 'Hidden', 'NOME': 'TextEdit', 'ENDEREÇO': 'TextEdit', 'UF': 'TextEdit', 'TELEFONE': 'TextEdit', 'E-MAIL': 'TextEdit', 'SITE': 'TextEdit'});
lyr_Incinerador_6.set('fieldImages', {'id': 'Hidden', 'NOME': 'TextEdit', 'ENDEREÇO': 'TextEdit', 'UF': 'TextEdit', 'TELEFONE': 'TextEdit', 'E-MAIL': 'E-mail', 'SITE': 'TextEdit'});

lyr_EstadosRegioes_2.set('fieldLabels', {'ID': 'hidden field', 'NOME': 'header label', 'SIGLA_UF': 'inline label', 'REGIAO': 'inline label', 'CodUF': 'inline label'});
lyr_UnidadesdescentralizadasdereciclagemUDR_3.set('fieldLabels', {'id': 'hidden field', 'NOME': 'header label', 'ENDEREÇO': 'inline label', 'UF': 'inline label', 'TELEFONE': 'inline label', 'E-MAIL': 'inline label'});
lyr_CentraisderegeneraoearmazenamentoCRA_4.set('fieldLabels', {'id': 'hidden field', 'NOME': 'header label', 'ENDEREÇO': 'inline label', 'UF': 'inline label', 'TELEFONE': 'inline label', 'E-MAIL': 'inline label', 'SITE': 'inline label'});
lyr_ManufaturaReversa_5.set('fieldLabels', {'id': 'hidden field', 'NOME': 'header label', 'ENDEREÇO': 'inline label', 'UF': 'inline label', 'TELEFONE': 'inline label', 'E-MAIL': 'inline label', 'SITE': 'inline label'});
lyr_Incinerador_6.set('fieldLabels', {'id': 'hidden field', 'NOME': 'header label', 'ENDEREÇO': 'inline label', 'UF': 'inline label', 'TELEFONE': 'inline label', 'E-MAIL': 'inline label', 'SITE': 'inline label'});

lyr_Incinerador_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
