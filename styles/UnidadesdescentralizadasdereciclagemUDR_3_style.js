var size = 0;
var placement = 'point';

var style_UnidadesdescentralizadasdereciclagemUDR_3 = function(feature, resolution){
    var context = { feature: feature, variables: {} };
    var style = [ new ol.style.Style({
        image: new ol.style.Icon({
            scale: 0.08,
            anchor: [0.5, 0.5],
            anchorXUnits: "fraction",
            anchorYUnits: "fraction",
            src: "https://raw.githubusercontent.com/OutputGEO/webmap_pnud/main/styles/legend/logo_HCFCs.png"
        })
    })];
    return style;
};
