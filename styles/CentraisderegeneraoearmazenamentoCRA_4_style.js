var size = 0;
var placement = 'point';

var style_CentraisderegeneraoearmazenamentoCRA_4 = function(feature, resolution){
    var context = { feature: feature, variables: {} };
    var style = [ new ol.style.Style({
        image: new ol.style.Icon({
            scale: 0.50,
            anchor: [0.5, 0.5],
            anchorXUnits: "fraction",
            anchorYUnits: "fraction",
            src: "https://raw.githubusercontent.com/OutputGEO/webmap_pnud/main/styles/legend/logo_CRA_vermelho.png"
        })
    })];
    return style;
};
