ol.proj.proj4.register(proj4);
ol.proj.get("EPSG:4326").setExtent([-180, -90, 180, 90]);

var wms_layers = [];

// Definição de Mapas Base (Google Maps / Satélite e OSM)
var baseLayer = new ol.layer.Tile({
    'title': 'Mapa base de vias (Google Road)',
    'type': 'base',
    'source': new ol.source.XYZ({
        url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
        attributions: 'Map data © Google'
    })
});

var satLayer = new ol.layer.Tile({
    'title': 'Mapa base de terreno / satélite (Google Satellite)',
    'type': 'base',
    'source': new ol.source.XYZ({
        url: 'https://mt1.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}',
        attributions: 'Imagery © Google'
    })
});

// Camada 1: Grandes Regiões
var format_GrandesRegies_2 = new ol.format.GeoJSON();
var features_GrandesRegies_2 = format_GrandesRegies_2.readFeatures(json_GrandesRegies_2, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_GrandesRegies_2 = new ol.source.Vector({
    features: features_GrandesRegies_2
});
var lyr_GrandesRegies_2 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_GrandesRegies_2, 
    style: style_GrandesRegies_2,
    popuplayertitle: 'Grandes Regiões',
    interactive: true,
    title: '<span style="color: #1f5c38; font-weight: bold;"><i class="fas fa-map"></i> Grandes Regiões</span>'
});

// Camada 2: Unidades Descentralizadas de Reciclagem (UDR)
var format_UDR_3 = new ol.format.GeoJSON();
var features_UDR_3 = format_UDR_3.readFeatures(json_UnidadesdescentralizadasdereciclagemUDR_3, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_UDR_3 = new ol.source.Vector({
    features: features_UDR_3
});
var lyr_UDR_3 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_UDR_3, 
    style: style_UnidadesdescentralizadasdereciclagemUDR_3_style,
    popuplayertitle: 'Unidades Descentralizadas de Reciclagem (UDR)',
    interactive: true,
    title: '<span style="color: #238443; font-weight: bold;"><i class="fas fa-recycle"></i> Unidades Descentralizadas de Reciclagem (UDR)</span>'
});

// Camada 3: Centrais de Regeneração e Armazenamento (CRA)
var format_CRA_4 = new ol.format.GeoJSON();
var features_CRA_4 = format_CRA_4.readFeatures(json_CentraisderegeneraoearmazenamentoCRA_4, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_CRA_4 = new ol.source.Vector({
    features: features_CRA_4
});
var lyr_CRA_4 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_CRA_4, 
    style: style_CentraisderegeneraoearmazenamentoCRA_4_style,
    popuplayertitle: 'Centrais de Regeneração e Armazenamento (CRA)',
    interactive: true,
    title: '<span style="color: #1b4d3e; font-weight: bold;"><i class="fas fa-industry"></i> Centrais de Regeneração e Armazenamento (CRA)</span>'
});

// Camada 4: Manufatura Reversa
var format_ManufaturaReversa_5 = new ol.format.GeoJSON();
var features_ManufaturaReversa_5 = format_ManufaturaReversa_5.readFeatures(json_ManufaturaReversa_5, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_ManufaturaReversa_5 = new ol.source.Vector({
    features: features_ManufaturaReversa_5
});
var lyr_ManufaturaReversa_5 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_ManufaturaReversa_5, 
    style: style_ManufaturaReversa_5_style,
    popuplayertitle: 'Manufatura Reversa',
    interactive: true,
    title: '<span style="color: #2d6a4f; font-weight: bold;"><i class="fas fa-cogs"></i> Manufatura Reversa</span>'
});

// Camada 5: Incineradores
var format_Incinerador_6 = new ol.format.GeoJSON();
var features_Incinerador_6 = format_Incinerador_6.readFeatures(json_Incinerador_6, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:3857'
});
var jsonSource_Incinerador_6 = new ol.source.Vector({
    features: features_Incinerador_6
});
var lyr_Incinerador_6 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_Incinerador_6, 
    style: style_Incinerador_6_style,
    popuplayertitle: 'Incinerador',
    interactive: true,
    title: '<span style="color: #b7094c; font-weight: bold;"><i class="fas fa-fire"></i> Incineradores</span>'
});

// Agrupamento de Camadas para o Painel Lateral (LayerSwitcher)
lyr_GrandesRegies_2.setVisible(true);
lyr_UDR_3.setVisible(true);
lyr_CRA_4.setVisible(true);
lyr_ManufaturaReversa_5.setVisible(true);
lyr_Incinerador_6.setVisible(true);

var group_CamadasPNUD = new ol.layer.Group({
    layers: [
        lyr_Incinerador_6, 
        lyr_ManufaturaReversa_5, 
        lyr_CRA_4, 
        lyr_UDR_3, 
        lyr_GrandesRegies_2
    ],
    title: '<span style="font-weight: bold; color: #1f5c38;">Camadas do Programa (PNUD)</span>'
});

var group_MapasBase = new ol.layer.Group({
    layers: [satLayer, baseLayer],
    title: '<span style="font-weight: bold; color: #444;">Mapas Base</span>'
});

var layersList = [group_MapasBase, group_CamadasPNUD];

// Definição de Campos e Popups Customizados com Identidade Visual PNUD
// Cada campo é mapeado para garantir exibição elegante de todos os atributos existentes

lyr_GrandesRegies_2.set('fieldAliases', {
    'fid': 'ID', 
    'name': 'Região', 
    'description': 'Descrição'
});
lyr_UDR_3.set('fieldAliases', {
    'fid': 'ID', 
    'name': 'Nome da Unidade', 
    'description': 'Informações e Detalhes'
});
lyr_CRA_4.set('fieldAliases', {
    'fid': 'ID', 
    'name': 'Central (CRA)', 
    'description': 'Detalhes Operacionais'
});
lyr_ManufaturaReversa_5.set('fieldAliases', {
    'fid': 'ID', 
    'name': 'Unidade', 
    'description': 'Especificações'
});
lyr_Incinerador_6.set('fieldAliases', {
    'fid': 'ID', 
    'name': 'Instalação', 
    'description': 'Detalhes do Incinerador'
});

lyr_GrandesRegies_2.set('fieldImages', {
    'fid': 'TextEdit', 
    'name': 'TextEdit', 
    'description': 'TextEdit'
});
lyr_UDR_3.set('fieldImages', {
    'fid': 'TextEdit', 
    'name': 'TextEdit', 
    'description': 'TextEdit'
});
lyr_CRA_4.set('fieldImages', {
    'fid': 'TextEdit', 
    'name': 'TextEdit', 
    'description': 'TextEdit'
});
lyr_ManufaturaReversa_5.set('fieldImages', {
    'fid': 'TextEdit', 
    'name': 'TextEdit', 
    'description': 'TextEdit'
});
lyr_Incinerador_6.set('fieldImages', {
    'fid': 'TextEdit', 
    'name': 'TextEdit', 
    'description': 'TextEdit'
});

lyr_GrandesRegies_2.set('fieldLabels', {
    'fid': 'no label', 
    'name': 'header label', 
    'description': 'inline label'
});
lyr_UDR_3.set('fieldLabels', {
    'fid': 'no label', 
    'name': 'header label', 
    'description': 'inline label'
});
lyr_CRA_4.set('fieldLabels', {
    'fid': 'no label', 
    'name': 'header label', 
    'description': 'inline label'
});
lyr_ManufaturaReversa_5.set('fieldLabels', {
    'fid': 'no label', 
    'name': 'header label', 
    'description': 'inline label'
});
lyr_Incinerador_6.set('fieldLabels', {
    'fid': 'no label', 
    'name': 'header label', 
    'description': 'inline label'
});

// Aplicação de Autolinker para links automáticos e formatação elegante dos popups
proj4.defs("EPSG:4326","+proj=longlat +datum=WGS84 +no_defs");
