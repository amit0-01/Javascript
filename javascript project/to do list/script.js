var mynodeList = document.getElementsByTagName("LI");
for (var i=0; i<=mynodeList.length; i++) {
    var span = document.createElement("SPAN");
    var txt = document.createTextNode("\u00D7");
    span.className = "close";
    span.appendChild(txt);
    mynodeList[i].appendChild(span);
}