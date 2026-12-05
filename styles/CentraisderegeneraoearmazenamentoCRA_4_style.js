var size = 0;
var placement = 'point';

var style_CentraisderegeneraoearmazenamentoCRA_4 = function(feature, resolution){
    var context = { feature: feature, variables: {} };
    var labelText = "";
    if (feature.get("NOME") !== null) {
        labelText = String(feature.get("NOME"));
    }
    var style = [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [150, 150],
                  scale: 0.18,
                  anchor: [0.5, 0.5],
                  anchorXUnits: "fraction",
                  anchorYUnits: "fraction",
                  src: "https://raw.githubusercontent.com/OutputGEO/webmap_pnud/refs/heads/main/styles/legend/logo_CRA_vermelho.png"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont, labelFill, placement, bufferColor, bufferWidth)
    })];
    return style;
};
