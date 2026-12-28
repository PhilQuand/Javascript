(function($) {
  $.fn.InfosComités = function(options) {

    //if (typeof options === 'undefined' || typeof options.href === 'undefined') return;

    var strMapTitle = '';
    if (typeof options !== 'undefined' && typeof options.mapTitle !== 'undefined') strMapTitle = options.mapTitle;
    var strMapRef = '<div class="refComiteTours"><center><i>carte développée en collaboration avec le <a href="https://collectifsante37.blogspot.com">comité de Tours</a></i></center></div>';
    //if (typeof options !== 'undefined' && typeof options.mapRef !== 'undefined') strMapRef = options.mapRef;*/

    if (typeof options === 'undefined' || typeof options.href === 'undefined') {
      var hrefLength = 0;
    }
    else {
      var href = options.href;
      var hrefLength = href.length;
      if (typeof href[hrefLength - 1].svgInfosCarte === 'undefined' && href[hrefLength - 1].svgInfos.length < 4) hrefLength--
    }
    var iFrameGalleryOpt = {};
    iFrameGalleryOpt.archi = [];
    var infoRows = $(this).find('.infoEvents-wrapper');
    if (infoRows.length == 0) {
      var infoRows = $('<div class="infoEvents-wrapper"></div>');
      $(this).append(infoRows);
    }
    for (i = 0; i < hrefLength; i++) {
      if (typeof href[i].svgInfosCarte === 'undefined') href[i].weekInfos = href[i].svgInfos[0] + ', ' + href[i].svgInfos[1] + ' ' + href[i].svgInfos[2] + ' ' + href[i].svgInfos[3];
      else href[i].weekInfos = href[i].svgInfosCarte[0] + ', ' + href[i].svgInfosCarte[1] + ' ' + href[i].svgInfosCarte[2] + ' ' + href[i].svgInfosCarte[3];
    }
    for (i = 0; i < hrefLength; i++) {
      href[i].dateDeb = getDateDeb(href[i].weekInfos);
      href[i].dateFin = getDateFin(href[i].weekInfos);
      iFrameGalleryOpt.archi.push({
        svgInfos: href[i].svgInfos,
        idG: href[i].idG,
        inlineProgram: "inlineMap"
      })
    }
    if (iFrameGalleryOpt.archi.length > 0) iFrameGalleryOpt.archi[0].idGlinkID = 'MapLetters';
    iFrameGalleryOpt.accessmode = 'linkMapID';
    var infoMapWrap = $('<div id="infoMap-wrapper">');
    $(this).append(infoMapWrap);
    var hrefAfDeb = 3;
    if (hrefLength < 4) hrefAfDeb = hrefLength - 1;
    if (hrefLength > 1) {
      var dateDeb = href[hrefAfDeb].dateDeb;
      var strDeb = href[hrefAfDeb].dateDeb.getFullYear() + "-" + ("0" + (href[hrefAfDeb].dateDeb.getMonth() + 1)).slice(-2) + "-" + ("0" + href[hrefAfDeb].dateDeb.getDate()).slice(-2);
      var dateFin = href[0].dateFin;
      var strFin = href[0].dateFin.getFullYear() + "-" + ("0" + (href[0].dateFin.getMonth() + 1)).slice(-2) + "-" + ("0" + href[0].dateFin.getDate()).slice(-2);
      var dateDeb = href[hrefLength - 1].dateDeb;
      infoMapWrap.append('<div class="DateRange-wrapper"><span>' + strMapTitle + '</span><label for="from"> du : </label><input type="text" class="datepick" id="from" name="from" value="' + strDeb + '"> <label for="to"> au : </label><input type="text" class="datepick" id="to" name="to" value="' + strFin + '"> <button class="getFancyFocus  ui-button ui-widget ui-corner-all">OK</button></div>');
    }
    else {
      infoMapWrap.append('<div class="dispInfoMap">' + strMapTitle + '</div>', '<button type="button" class="styled" id="btData">Données</button>');
    }

    $(document).ready(function() {
      $('#btData').click(function(e) {
        var blockData = $('.infosComités');
        if (blockData.css('display') == 'block') {
          $('#btData').html('Données');
          $('.dispInfoMap').css('display', 'block')
          map.invalidateSize();
          $('.infosComités').css('display', 'none')
          //$('.infosComités').classList.add("no-pdf")
        }
        else {
          $('#btData').html('Carte');
          $('.dispInfoMap').css('display', 'none')
          //$('.dispInfoMap').classList.add("no-pdf")
          $('.infosComités').css('display', 'block')
        }
      });
      $('#btData').trigger("click");
    });

    if (typeof options === 'undefined' || typeof options.iFrameGallery === 'undefined') {
      if (hrefLength == 0) var iFrameGallery = false;
      else var iFrameGallery = true;
    }
    else iFrameGallery = options.iFrameGallery;

    if (iFrameGallery) {
      $(this).append('<div id="linkMapID"><div id="MapLetters"><svg width="100%" height="100%" viewBox="0 0 650 621" version="1.1" xmlns="https://www.w3.org/2000/svg" xmlns:xlink="https://www.w3.org/1999/xlink" xml:space="preserve" xmlns:serif="https://www.serif.com/" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:1.5;"><g transform="matrix(1,0,0,1,-316.691,-56.7425)"><g transform="matrix(0.90598,0,0,0.985225,85.301,2.32331)"><path d="M967.734,669.87L966.823,338.503L904.275,367.365L891.997,380.877L890.514,446.137" style="fill:none;stroke:black;stroke-width:7.4px;"/></g><g transform="matrix(0.0273775,0.771394,-0.714296,0.025351,1171.36,221.814)"><path d="M135.195,299.497L164.379,370.473L89.913,370.473L135.195,299.497Z" style="fill:rgb(33,10,10);stroke:black;stroke-width:5.38px;"/></g><g transform="matrix(-0.00462607,-0.775534,0.628174,-0.00374707,134.852,433.178)"><path d="M127.146,299.497L164.379,370.473L89.913,370.473L127.146,299.497Z" style="fill:rgb(33,10,10);stroke:black;stroke-width:5.67px;"/></g><g transform="matrix(1.91433,0.0348383,-0.0180636,0.992577,405.386,-242.96)"><path d="M127.146,299.497L164.379,370.473L89.913,370.473L127.146,299.497Z" style="fill:rgb(33,10,10);stroke:black;stroke-width:2.62px;"/></g><g transform="matrix(0.983677,0,0,1.01056,7.35674,-8.77642)"><path d="M318.537,665.59L341.569,449.785L947.575,448.054L970.947,674.897L318.025,672.194L320.629,341.979L378.463,371.661L388.558,380.433L392.425,390.996L394.731,449.633" style="fill:none;stroke:black;stroke-width:7.02px;"/></g><path d="M368.563,354.974L369.883,140.556L380.152,130.651L772.218,130.703L907.865,266.05L910.49,357.604" style="fill:none;stroke:black;stroke-width:7px;"/><g transform="matrix(0.877185,0,0,0.877185,465.273,148.966)"><text x="51.233px" y="240.544px" style="font-family:' + "' ArialMT', 'Arial'" + ', sans-serif;font-size:288px;">@</text></g><g transform="matrix(1,0,0,1,-68.7214,27.1855)"><text x="573.93px" y="506.263px" style="font-family:' + "'ArialMT', 'Arial'" + ', sans-serif;font-size:96px;fill:rgb(197,33,33);">Accès</text><text x="456.485px" y="605.403px" style="font-family:' + "'ArialMT', 'Arial'" + ', sans-serif;font-size:96px;fill:rgb(197,33,33);">aux lettres</text></g></g></svg></div></div></div></div>');

      setCoordMapInfos("CoordMapInfos", iFrameGalleryOpt);
    }

    var infoMap = $('<div id="infoMap" class="dispInfoMap"></div>');
    infoMapWrap.append(infoMap);
    var map = initMap('infoMap');
    if (strMapRef != '') infoMapWrap.append('<div class="dispInfoMap">' + strMapRef + '</div>');

    if (typeof options === 'undefined' || typeof options.inpLocationClass === 'undefined') var inpLocationClass = '';
    else var inpLocationClass = options.inpLocationClass;

    //if (typeof options === 'undefined' || typeof options.divBannerCoordHTML === 'undefined') var divBannerCoordHTML = '<img border="0" data-original-height="510" data-original-width="1246" src="https://1.bp.blogspot.com/-xZr9da-vFx4/XZCsqI4CqMI/AAAAAAAAkBk/ohNk8U3SAjMs_Ab4tVLg_fN1TyT_wRzRwCLcBGAsYHQ/s320/Bannie%25CC%2580re%2BCoordination%2BNationale.png" width="320" /><img border="0" data-original-height="200" data-original-width="600" src="https://1.bp.blogspot.com/-pXVkNpYJIk8/XZCohoeh7eI/AAAAAAAAkBQ/v2KhWtV8COg6VS95lEZOfl0TkbSVuvXSgCLcBGAsYHQ/s320/L%2527e%25CC%2581cho%2Bdes%2Bcomite%25CC%2581s.png"/>';
    var divBannerCoordHTML = '';
    if (typeof options !== 'undefined' && typeof options.divBannerCoordHTML !== 'undefined') var divBannerCoordHTML = options.divBannerCoordHTML;
    var divBannerCoordImgCount = (divBannerCoordHTML.match(/<img/g) || []).length;

    if (typeof options === 'undefined' || typeof options.popupHeadClass === 'undefined') var popupHeadClass = '';
    else var popupHeadClass = options.popupHeadClass;

    if (typeof options === 'undefined' || typeof options.iconMarkers === 'undefined') {
      var iconMarkersLength = 0;
    }
    else {
      var iconMarkers = options.iconMarkers;
      var iconMarkersLength = iconMarkers.length;
    }

    function setMapView() {
      /*map.setView({
        lat: 47,
        lng: 1.689
      }, 6);*/
      map.fitBounds([
        [51.10, 2.47],
        [48.37, -5.16],
        [43.38, -1.85],
        [42.47, 3.16],
        [43.80, 7.96],
        [49.03, 8.08],
        [49.03, 8.08]
      ]);
    }
    var indexEvent = [
      []
    ];
    var indexCal = 0;
    var indexEnd = hrefAfDeb;
    var indIndex = [];
    for (i = 0; i <= hrefAfDeb; i++) {
      indIndex.push(i);
    }
    for (i = 0; i < iconMarkersLength; i++) {
      iconMarkers[i].nbMapEvents = 0;
      if (jQuery.type(iconMarkers[i].icon) == 'string') {
        iconMarkers[i].icon = eval(iconMarkers[i].icon);
      }
    }
    var divBannerCoord, divLegend;
    var result = getMyInnerLinkContent();

    function getDateDeb(weekInfos) {
      var weekDateFin = getDateFin(weekInfos);
      var date = weekInfos.split("du")[1].split("au")[0] + weekInfos.substr(weekInfos.length - 5, weekInfos.length - 1);
      date = monthFR2EN(date);
      var frDate = new Date(date);
      if (weekDateFin < frDate) {
        var frDateYear = frDate.getFullYear();
        var dateMod = date.replace(frDateYear, frDateYear - 1);
        //frDate = frDate.setFullYear(frDateYear);
        frDate = new Date(dateMod);
      }
      return frDate;
    }

    function getDateFin(weekInfos) {
      var date = weekInfos.split("au")[1];
      date = monthFR2EN(date);
      var frDate = new Date(date);
      return frDate;
    }

    function monthFR2EN(inpDate) {
      inpDate = inpDate.replace("janvier", "january");
      inpDate = inpDate.replace("février", "february");
      inpDate = inpDate.replace("mars", "march");
      inpDate = inpDate.replace("avril", "april");
      inpDate = inpDate.replace("mair", "may");
      inpDate = inpDate.replace("juin", "june");
      inpDate = inpDate.replace("juillet", "july");
      inpDate = inpDate.replace("août", "august");
      inpDate = inpDate.replace("septembre", "september");
      inpDate = inpDate.replace("octobre", "october");
      inpDate = inpDate.replace("novembre", "november");
      inpDate = inpDate.replace("décembre", "december");
      return inpDate;
    }

    function getMyInnerLinkContent() {
      if (hrefLength == 0) {
        if (isLinkContent('')) return;
        /*var allText = $('.corpsLettre');
        var allText = $('.corpsLettre')[0].innerHTML;*/
        var allText = $('.corpsLettre').html();
        return getBody(allText);
      }
      if (isLinkContent(href[indIndex[indexCal]].weekInfos)) return;
      var theURL = href[indIndex[indexCal]].idG;
      var xmlhttp = false;
      loadXMLDoc(theURL);
      if (xmlhttp == false) {
        //alert("timeout");
        return '';
      }
      else {
        var allText = xmlhttp.responseText;
        return getBody(allText);
      }

      function isLinkContent(weekInfos) {
        var retVal = false;
        $('.infoEvents-wrapper').find('.inforWeek').each(function() {
          if (weekInfos == '' || weekInfos == $(this).attr('data-weekInfos')) {
            var result = $(this).find('.inforEvent');
            var itemsLength = result.length
            if (itemsLength > 0) {
              result.each(function() {
                var infoPopUps = JSON.parse($(this).find('.markerLocation').html());
                var iconMarker = infoPopUps.iconMarker
                if (typeof iconMarker.icon !== 'undefined') {
                  iconMarker.icon = new L.Icon(iconMarker.icon.options);
                }
                infoPopUps.doc = $(this).find('.markerPopUp').html()
                infoPopUps = [infoPopUps];
                var output = add2Layer(infoPopUps, setMapView, itemsLength);
              });
            }
            else {
              if (indexCal < indexEnd) {
                indexEvent.push([]);
                indexCal++;
                var result = getMyInnerLinkContent();
                retVal = true;
              }
              else {
                endMarkerBuild(indexEvent, setMapView);
              }
            }
            retVal = true;
          }
        });
        return retVal;
      }

      function getBody(content) {
        var other = $("<div>").html(content);

        // ajout des images
        var pictures = other.find('.corpsLettrePictures img')
        if (pictures.length > 0) {
          var hrefImg;
          pictures.each(function() {
            var textPicture = $(this).prev().text().split(" ");
            if (textPicture == "") textPicture = $(this).parent().prev().text().split(" ");
            textPicture = textPicture[textPicture.length - 1];
            hrefImg = $(this).attr('src');
            console.log('textPicture : ' + textPicture + 'hrefImg : ' + hrefImg);
            other.find('.corpsLettre img').each(function() {
              if (~$(this).attr('src').indexOf(textPicture)) {
                console.log('img : ' + $(this).attr('src') + ' trouvée...');
                $(this).attr('src', hrefImg);
              };
            });
          });
        }

        var post = $("<div>").append(other);
        var result = post.find('.infoComité');
        if (result.length == 0) {
          other.CNLetterParser();
          post = $("<div>").append(other);
          result = post.find('.infoComité');
        }
        if (result.length > 0) {
          var newWeek = $('<div class="inforWeek"></div>');
          if (hrefLength > 0) newWeek.attr('data-weekInfos', href[indIndex[indexCal]].weekInfos)
          infoRows.append(newWeek);
          result.each(function() {
            var newItem = $('<div class="inforEvent"></div>');
            newWeek.append(newItem);
            var newItemPopup = $('<div class="markerPopUp"></div>');
            var newItemLocation = $('<div class="markerLocation"></div>');
            newItem.append(newItemPopup, newItemLocation);
            newItemPopup.append($(this));
            if (inpLocationClass == '') var inpLocation = $(this).find('span').first().html();
            else var inpLocation = $(this).find('.' + inpLocationClass).first().html();
            var iconMarker = '';
            for (i = 0; i < iconMarkersLength; i++) {
              if ($(this).hasClass(iconMarkers[i].class)) {
                iconMarker = iconMarkers[i];
              }
            }
            var doc = setMarkerPopup($(this))
            getLocationCoord(inpLocation, doc, iconMarker, newItemLocation, result.length);
          });
          return result;
        }
        else {
          if (indexCal < indexEnd) {
            indexEvent.push([]);
            indexCal++;
            var result = getMyInnerLinkContent();
            //return output;
            return;
          }
          endMarkerBuild(indexEvent, setMapView);
          //return output;
          return;
        }
      }

      function setMarkerPopup(_this) {
        _this.wrap($('<div class="popup-wrapper"></div>'));
        var popupHead = $('<div class="popupHead ' + popupHeadClass + '"></div>');
        _this.before(popupHead);
        popupHead.append(_this.find('p').first());
        if (hrefLength > 0) {
          var weekInfos = $('<center>' + href[indIndex[indexCal]].weekInfos + '</center>');
          popupHead.append(weekInfos);
        }
        _this.addClass('popupBody');
        return _this.parent().html();
      }

      function getLocationCoord(inpLocation, doc, iconMarker, newItemLocation, itemsLength) {
        var inpLocationUP = inpLocation.toUpperCase();
        for (i = 0; i < inpAddress.length; i++) {
          //if (inpAddress[i].inpText.indexOf(inpLocation) > -1) {
          if (inpLocationUP.indexOf(inpAddress[i].inpText.toUpperCase()) > -1) {
            var infoPopUps = [{
              lat: inpAddress[i].lat,
              lng: inpAddress[i].lng,
              doc: doc,
              iconMarker: iconMarker,
              newItemLocation: newItemLocation
            }];
            var output = add2Layer(infoPopUps, setMapView, itemsLength);
            /*infoPopUps = { lat: inpAddress[i].lat, lng: inpAddress[i].lng, iconMarker: iconMarker };
            newItemLocation.html(JSON.stringify(infoPopUps));*/
            return;
          }
        }
        var infoPopUps = [{
          adresse: inpLocation,
          doc: doc,
          iconMarker: iconMarker,
          newItemLocation: newItemLocation
        }];
        var output = add2Layer(infoPopUps, setMapView, itemsLength);
        /*infoPopUps = { lat: output[0].lat, lng: output[0].lng, iconMarker: iconMarker };
        newItemLocation.html(JSON.stringify(infoPopUps));*/
      };


      function add2Layer(inputCollection, setCallBack, itemsLength) {

        var output = [];
        for (var i = 0; i < inputCollection.length; i++) {
          var input = inputCollection[i];
          var inpLocation = input.adresse;
          if (typeof input.adresse !== 'undefined') {
            input.adresse = input.adresse.replace("-", ",") + ', France';
            L.esri.Geocoding.geocode({
                requestParams: {
                  maxLocations: 1
                }
              })
              .text(input.adresse)
              .run(function(error, results, response) {
                console.log('input adresse:', inpLocation);
                console.log('input adresse:', input.adresse);
                console.log('results:', results);
                console.log('first result lat', results.results[0].latlng.lat);
                console.log('first result lng', results.results[0].latlng.lng);
                infoPopUps = {
                  lat: results.results[0].latlng.lat,
                  lng: results.results[0].latlng.lng,
                  iconMarker: input.iconMarker
                };
                input.newItemLocation.html(JSON.stringify(infoPopUps));
                input = {
                  lat: results.results[0].latlng.lat,
                  lng: results.results[0].latlng.lng,
                  doc: input.doc,
                  iconMarker: input.iconMarker
                }
                indexEvent[indexCal].push(input);
                output.push(input);
                if (indexEvent[indexCal].length < itemsLength) return output;
                if (indexCal < indexEnd) {
                  indexEvent.push([]);
                  indexCal++;
                  var result = getMyInnerLinkContent();
                  return output;
                }
                endMarkerBuild(indexEvent, setCallBack);
                return output;
              });
          }
          else {
            if (typeof input.newItemLocation !== 'undefined') {
              infoPopUps = {
                lat: input.lat,
                lng: input.lng,
                iconMarker: input.iconMarker
              };
              input.newItemLocation.html(JSON.stringify(infoPopUps));
            }
            indexEvent[indexCal].push(input);
            output.push(input);
            if (indexEvent[indexCal].length < itemsLength) return output;
            if (indexCal < indexEnd) {
              indexEvent.push([]);
              indexCal++;
              var result = getMyInnerLinkContent();
              return output;
            }
            endMarkerBuild(indexEvent, setCallBack);
            return output;
          }
          output.push(input);
        }
        return output;
      };

      function endMarkerBuild(indexEvent, setCallBack) {
        markers = L.markerClusterGroup({
          maxClusterRadius: 5
        }).addTo(map);

        for (i = 0; i < indexEvent.length; i++) {
          console.log('href n°', i, " n° events ", indexEvent[i].length);

          for (j = 0; j < indexEvent[i].length; j++) {
            for (k = 0; k < iconMarkersLength; k++) {
              if (indexEvent[i][j].iconMarker.class == iconMarkers[k].class) {
                iconMarkers[k].nbMapEvents++;
              }
            }
            marker = makePopUp(indexEvent[i][j], setCallBack);
            markers.addLayer(marker);
          }
        }
        divLegend.innerHTML = '';
        for (k = 0; k < iconMarkersLength; k++) {
          if (typeof iconMarkers[k].title !== 'undefined' && iconMarkers[k].nbMapEvents > 0) {
            if (typeof iconMarkers[k].icon === 'undefined') {
              divLegend.innerHTML += '<img src="https://unpkg.com/leaflet@1.4.0/dist/images/marker-icon-2x.png"> ' + iconMarkers[k].nbMapEvents + ' ' + iconMarkers[k].title + '<br>'
            }
            else {
              divLegend.innerHTML += '<img src="' + iconMarkers[k].icon.options.iconUrl + '"> ' + iconMarkers[k].nbMapEvents + ' ' + iconMarkers[k].title + '<br>'
            }
          }
        }
        if (divLegend.innerHTML == '') {
          $('.legend.leaflet-control').css('display', 'none');
          //$('.legend.leaflet-control').classList.add("no-pdf")
        }
        divBannerCoord.innerHTML = divBannerCoordHTML;
        $('.bannerCoord').addClass('bannerCoord-' + divBannerCoordImgCount)

        Promise.all([
          //  chargements des dépendances css
          load.css('https://cdn.jsdelivr.net/npm/leaflet-easybutton@2/src/easy-button.css'),
          load.css('https://use.fontawesome.com/releases/v5.0.6/css/all.css'),
          //  chargements des dépendances js
          load.js('https://cdn.jsdelivr.net/npm/leaflet-easybutton@2/src/easy-button.js'),
          //load.js('https://philquand.github.io/Javascript/LeafLet/leaflet-button/L.Control.Button.js'),
        ])
        .then(function() {
          console.log('Everything has loaded!');
          checkautresDepts(map, indexEvent);

          function checkautresDepts(map, indexEvent) {
            //console.log("iconMarkers length : " + iconMarkers.length)
            var autresDepts = [{
                name: 'Corse',
                bounds: L.latLngBounds([
                  [43.07, 8.39],
                  [41.29, 9.74]
                ]),
                /*title: 'vol vers la Corse',
                flyTo: {
                      lat: 42.19,
                      lng: 9.08
                    },*/
                hasevents: false
              },
               {
                name: 'Martinique',
                bounds: L.latLngBounds([
                  [14.905, -61.500],
                  [14.377, -60.762]
                ]),
                /*title: 'vol vers la Martinique',
                flyTo: {
                      lat: 14.7297,
                      lng: -60.9655
                    },*/
                hasevents: false
              },
             {
                name: 'Guadeloupe',
                bounds: L.latLngBounds([
                  [16.5572, -61.971],
                  [15.7881, -60.946]
                ]),
                /*title: 'vol vers la Guadeloupe',
                flyTo: {
                      lat: 16.228,
                      lng: -61.526
                    },*/
                hasevents: false
              },
              {
                name: 'Guyane',
                bounds: L.latLngBounds([
                  [6.16, -55.08],
                  [1.88, -51.16]
                ]),
                /*title: 'vol vers la Guyane',
                flyTo: {
                      lat: 3.945,
                      lng: -53.13
                    },*/
                hasevents: false
              },
              {
                name: 'La Réunion',
                bounds: L.latLngBounds([
                  [-19.6496, 54.5825],
                  [-21.6107, 58.1036]
                ]),
                /*title: 'vol vers la Réunion',
                flyTo: {
                      lat: -20.887,
                      lng: 55.455
                    },*/
                hasevents: false
              },
               {
                name: 'Mayote',
                bounds: L.latLngBounds([
                  [-12.6383, 45.0049],
                  [-12.9798, 45.3081]
                ]),
                /*title: 'vol vers Mayote',
                flyTo: {
                      lat: -20.887,
                      lng: 55.455
                    },*/
                hasevents: false
              },
             {
                name: 'Hexagone',
                bounds: L.latLngBounds([
                  [51.10, 2.47],
                  [48.37, -5.16],
                  [43.38, -1.85],
                  [42.47, 3.16],
                  [43.80, 7.96],
                  [49.03, 8.08],
                  [49.03, 8.08]
                ]),
                hasevents: false
              }
            ];
            autresDepts = checkautresDeptsBounds(autresDepts, indexEvent);
            /*var button = new L.Control.Button(autresDepts[0], {
              position: 'bottomleft',
              className: 'autresDepts styled'
            });
            button.addTo(map);
            var Corse = function () {
                      map.setView({
                        lat: 42.19,
                        lng:  9.08
                      }, 6);
            };
            var Guyane = function () {
                      map.setView({
                        lat: 3.945,
                        lng:  -53.13
                      }, 6);
            };
            var Hexagone = function () {
                      map.fitBounds([
                        [51.10, 2.47],
                        [48.37, -5.16],
                        [43.38, -1.85],
                        [42.47, 3.16],
                        [43.80, 7.96],
                        [49.03, 8.08],
                        [49.03, 8.08]
                      ]);
            };
            $('.autresDepts').css('background-color','green');
            $('.autresDepts').css('bottom','125px');
            $('.autresDepts').css('left','20px');
            var button2Index = 0;
            button.on('click', function (){
                 var button1Index = button2Index;
                 button2Index = button2Index + 1;
                 if( button2Index == autresDepts.length ) button2Index = 0;
                 //alert(button2Index);
            $('.autresDepts').html(autresDepts[button2Index]);
                 var autresDeptsFunc = autresDepts[button1Index] +  '()';
                 eval(autresDeptsFunc);
            });*/
            /*var button1 = new L.Control.Button('Toggle me  1', {
              toggleButton: 'active'
            });
            button1.addTo(map);
            button1.on('click', function () {
                if (button1.isToggled()) {
                $(this)._container.html('buttonis on');
               alert('button on!');
                } else {
               alert('button off!');
                $(this)._container.html('buttonis off');
                }
            }); 
            var button2 = new L.Control.Button('Toggle me  2', {
              toggleButton: 'active'
            });
            button2.addTo(map);
            button2.on('click', function () {
                if (button2.isToggled()) {
                $(this)._container.html('buttonis on');
               alert('button on!');
                } else {
               alert('button off!');
                $(this)._container.html('buttonis off');
                }
            });*/
            var states = [];
            for (var i = 0; i < autresDepts.length; i++) {
              if (!autresDepts[i].hasevents) continue
              var localState = {};
              localState.stateName = autresDepts[i].name; // name the state
              j = i;
              do {
                j = j + 1;
                if (j == autresDepts.length) j = 0;
              }
              while (!autresDepts[j].hasevents);
              localState.nextStateName = autresDepts[j].name; // name of the next state
              localState.icon = 'fa-plane'; // and define its properties
              /*if (autresDepts[i].name == 'Hexagone') {
                localState.title = "retour vers l'Hexagone"; // like its title
                localState.bounds = autresDepts[i].bounds;
                localState.onClick = function(btn, map) { // and its callback
                  for (var j = 0; j < btn.options.states.length; j++) {
                    if (btn._currentState.stateName == btn.options.states[j].stateName) {
                      btn.state(btn.options.states[j].nextStateName); // change state on click!
                      map.flyToBounds(btn.options.states[j].bounds);
                      break;
                    }
                  }
                };
              }
              else {
                localState.title = autresDepts[i].title; // like its title
                localState.onClick = function(btn, map) { // and its callback
                  map.flyTo(autresDepts[i].flyTo, 6);
                  for (var j = 0; j < btn.options.states.length; j++) {
                    if (btn._currentState.stateName == btn.options.states[j].stateName) {
                      btn.state(btn.options.states[j].nextStateName); // change state on click!
                      break;
                    }
                  }
                } 
              }*/
              switch (autresDepts[i].name) {
                case 'Corse':
                  localState.title = 'vol vers la Corse'; // like its title
                  localState.onClick = function(btn, map) { // and its callback
                    map.flyTo({
                      lat: 42.19,
                      lng: 9.08
                    }, 6);
                    for (var j = 0; j < btn.options.states.length; j++) {
                      if (btn._currentState.stateName == btn.options.states[j].stateName) {
                        btn.state(btn.options.states[j].nextStateName); // change state on click!
                        break;
                      }
                    }
                  };
                  break;
                case 'Martinique':
                  localState.title = 'vol vers la Martinique'; // like its title
                  localState.onClick = function(btn, map) { // and its callback
                    map.flyTo({
                      lat: 14.7297,
                      lng: -60.9655
                    }, 6);
                    for (var j = 0; j < btn.options.states.length; j++) {
                      if (btn._currentState.stateName == btn.options.states[j].stateName) {
                        btn.state(btn.options.states[j].nextStateName); // change state on click!
                        break;
                      }
                    }
                  };
                  break;
                case 'Guadeloupe':
                  localState.title = 'vol vers la Guadeloupe'; // like its title
                  localState.onClick = function(btn, map) { // and its callback
                    map.flyTo({
                      lat: 16.228,
                      lng: -61.526
                    }, 6);
                    for (var j = 0; j < btn.options.states.length; j++) {
                      if (btn._currentState.stateName == btn.options.states[j].stateName) {
                        btn.state(btn.options.states[j].nextStateName); // change state on click!
                        break;
                      }
                    }
                  };
                  break;
                case 'Guyane':
                  localState.title = 'vol vers la Guyane'; // like its title
                  localState.onClick = function(btn, map) { // and its callback
                    map.flyTo({
                      lat: 3.945,
                      lng: -53.13
                    }, 6);
                    for (var j = 0; j < btn.options.states.length; j++) {
                      if (btn._currentState.stateName == btn.options.states[j].stateName) {
                        btn.state(btn.options.states[j].nextStateName); // change state on click!
                        break;
                      }
                    }
                  };
                  break;
                case 'La Réunion':
                  localState.title = 'vol vers la Réunion'; // like its title
                  localState.onClick = function(btn, map) { // and its callback
                    map.flyTo({
                      lat: -20.887,
                      lng: 55.455
                    }, 6);
                    for (var j = 0; j < btn.options.states.length; j++) {
                      if (btn._currentState.stateName == btn.options.states[j].stateName) {
                        btn.state(btn.options.states[j].nextStateName); // change state on click!
                        break;
                      }
                    }
                  };
                  break;
                case 'Mayote':
                  localState.title = 'vol vers Mayote'; // like its title
                  localState.onClick = function(btn, map) { // and its callback
                    map.flyTo({
                      lat: -12.817,
                      lng: 45.150
                    }, 11);
                    for (var j = 0; j < btn.options.states.length; j++) {
                      if (btn._currentState.stateName == btn.options.states[j].stateName) {
                        btn.state(btn.options.states[j].nextStateName); // change state on click!
                        break;
                      }
                    }
                  };
                  break;
                default:
                  localState.title = "retour vers l'Hexagone"; // like its title
                  localState.bounds = autresDepts[i].bounds;
                  localState.onClick = function(btn, map) { // and its callback
                    for (var j = 0; j < btn.options.states.length; j++) {
                      if (btn._currentState.stateName == btn.options.states[j].stateName) {
                        btn.state(btn.options.states[j].nextStateName); // change state on click!
                        map.flyToBounds(btn.options.states[j].bounds);
                        break;
                      }
                    }
                  };
              }
              states.push(localState);
            }
            if (states.length > 1) {
              var stateChangingButton = L.easyButton({
                states: states
                /*[{
                        stateName: 'zoom-to-forest',        // name the state
                        icon:      'fa-plane',               // and define its properties
                        title:     'zoom to a forest',      // like its title
                        onClick: function(btn, map) {       // and its callback
                            map.setView([46.25,-121.8],10);
                            btn.state('zoom-to-school');    // change state on click!
                        }
                    }, {
                        stateName: 'zoom-to-school',
                        icon:      'fa-paper-plane',
                        title:     'zoom to a school',
                        onClick: function(btn, map) {
                            map.setView([42.3748204,-71.1161913],16);
                            btn.state('zoom-to-forest');
                        }
                }]*/
              });

              stateChangingButton.addTo(map);
            }
            function checkautresDeptsBounds(autresDepts, indexEvent) {
              for (i = 0; i < indexEvent.length; i++) {
                for (j = 0; j < indexEvent[i].length; j++) {
                  for (k = 0; k < autresDepts.length; k++) {
                    if (autresDepts[k].bounds.contains(indexEvent[i][j])) {
                      autresDepts[k].hasevents = true;
                    }
                  }
                }
              }
              return autresDepts;
            };

          };

        }).catch(function() {
          console.log('Oh no, epic failure!');
        });
      };

      function makePopUp(input, setCallBack) {

        if (typeof input.iconMarker === 'undefined' || typeof input.iconMarker.icon === 'undefined' || input.iconMarker.icon == '') {
          var marker = L.marker([input.lat, input.lng]);
        }
        else {
          var marker = L.marker([input.lat, input.lng], {
            icon: input.iconMarker.icon
          });
        }
        marker.bindPopup(input.doc, {
          maxWidth: 400,
          minWidth: 250,
          maxHeight: 300,
          className: 'popupCustom',
          autoPan: true,
          closeButton: true,
          autoPanPadding: [5, 5]
        });

        marker.getPopup().on('remove', function() {
          setCallBack();
        });

        marker.on('mouseover', function(e) {
          this.unbindTooltip();
          var myPopup = this.getPopup();
          var myPopupContent = $(myPopup.getContent());
          //var myPopupShortContent = myPopupContent.find('.popLieux');
          var myPopupShortContent = $(myPopupContent.html());
          var myTooltip = '<div class="popBody"><div class="popLieux" style="background-color: ' + myPopupShortContent.css('background-color') + '; color: ' + myPopupShortContent.css('color') + '; font-size: 12px; text-align: center; padding: 0 5px 0 5px">' + myPopupShortContent.text() + '</div><center><div class="popNote">clickez pour afficher les détails</div></center></div>'
          if (!this.isPopupOpen()) this.bindTooltip(myTooltip, {
            sticky: true
          }).openTooltip();
        });
        marker.on('click', function(e) {
          this.unbindTooltip();
        });

        return marker;
      }
      function getPart(content, element, iIndex, iShow) {
        var indices = [];
        var idx = content.indexOf(element);
        while (idx != -1) {
          indices.push(idx);
          idx = content.indexOf(element, idx + 1);
        }
        if (iShow == 'yes') {
          for (var i = 0; i < indices.length; i++) {
            var x = indices[i];
            x = content.indexOf(">", x + 1);
            var y = content.lastIndexOf("</body>");
            var z = content.slice(x + 1, y);
            alert('getBody for ' + element + ' :\ni = ' + i + '\n' + z);
          }
        }
        var x = indices[iIndex];
        x = content.indexOf(">", x + 1);
        var y = content.lastIndexOf("</body>");
        return content.slice(x + 1, y);
      }

      function loadXMLDoc(theURL) {
        if (window.XMLHttpRequest) { // code for IE7+, Firefox, Chrome, Opera, Safari, SeaMonkey
          xmlhttp = new XMLHttpRequest();
        }
        else { // code for IE6, IE5
          xmlhttp = new ActiveXObject("Microsoft.XMLHTTP");
        }
        xmlhttp.onreadystatechange = function() {
          if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
            //alert(xmlhttp.responseText);
          }
        }
        xmlhttp.open("GET", theURL, false);
        xmlhttp.send();
      }
    };

    function initMap(idMap) {

      'use strict'

      var map = loadMap(idMap);

      //zoomRemove(map);
      map.options.minZoom = 5;
      map.options.maxZoom = 8;

      function setMapView() {
        /*map.setView({
          lat: 47,
          lng: 1.689
        }, 6);*/
        map.fitBounds([
          [51.10, 2.47],
          [48.37, -5.16],
          [43.38, -1.85],
          [42.47, 3.16],
          [43.80, 7.96],
          [49.03, 8.08],
          [49.03, 8.08]
        ]);
      }
      setMapView();

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);

      var searchControl = L.esri.Geocoding.geosearch().addTo(map);

      var results = L.layerGroup().addTo(map);

      var redIcon = new L.Icon({
        iconUrl: 'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });
      searchControl.on('results', function(data) {
        results.clearLayers();
        for (var i = data.results.length - 1; i >= 0; i--) {
          results.addLayer(L.marker(data.results[i].latlng, {
            icon: redIcon
          }));
        }
      });

      var bannerCoord = L.control({
        //position: 'topright'
        position: 'bottomleft'
      });

      bannerCoord.onAdd = function(map) {
        divBannerCoord = L.DomUtil.create('div', 'bannerCoord');
        return divBannerCoord;
      };

      bannerCoord.addTo(map);

      var legend = L.control({
        position: 'bottomright'
      });

      legend.onAdd = function(map) {
        divLegend = L.DomUtil.create('div', 'legend');
        return divLegend;
      };

      legend.addTo(map);
      //checkautresDepts(map, iconMarkers);

      return map;
      // Constructeur de la carte LeafLet
      function loadMap(idMap) {
        L.map(idMap).remove();
        var map = L.map(idMap);

        map.createPane('labels');

        // This pane is above markers but below popups
        map.getPane('labels').style.zIndex = 650;

        // Layers in this pane are non-interactive and do not obscure mouse/touch events
        map.getPane('labels').style.pointerEvents = 'none';


        return map;

      };

      function zoomRemove(map) {
        //remove zoom functions
        map.removeControl(map.zoomControl);
        map.touchZoom.disable();
        map.doubleClickZoom.disable();
        map.scrollWheelZoom.disable();
        map.boxZoom.disable();
        map.keyboard.disable();
      }

    }
    if (hrefLength > 1) {
      $(".DateRange-wrapper button").click(function(event) {
        event.preventDefault();
        var timeMin = new Date(from.datepicker({
          dateFormat: 'yy-mm-dd'
        }).val());
        var timeMax = new Date(to.datepicker({
          dateFormat: 'yy-mm-dd'
        }).val());
        console.log("A new date selection was made: " + timeMin + ' to ' + timeMax);
        divLegend.innerHTML = '';
        for (k = 0; k < iconMarkersLength; k++) {
          if (typeof iconMarkers[k].title !== 'undefined' && iconMarkers[k].nbMapEvents > 0) {
            if (typeof iconMarkers[k].icon === 'undefined') {
              divLegend.innerHTML += '<img src="https://unpkg.com/leaflet@1.4.0/dist/images/marker-icon-2x.png"> ' + iconMarkers[k].nbMapEvents + ' ' + iconMarkers[k].title + '<br>'
            }
            else {
              divLegend.innerHTML += '<img src="' + iconMarkers[k].icon.options.iconUrl + '"> ' + iconMarkers[k].nbMapEvents + ' ' + iconMarkers[k].title + '<br>'
            }
          }
        }
        if (divLegend.innerHTML == '') $('.legend.leaflet-control').css('display', 'none');
        //if (divLegend.innerHTML == '') $('.legend.leaflet-control').classList.add("no-pdf");
        divBannerCoord.innerHTML = divBannerCoordHTML;
        $('.bannerCoord').addClass('bannerCoord-' + divBannerCoordImgCount)
        for (i = 0; i < hrefLength; i++) {
          if (timeMin <= href[i].dateFin) {
            indexEnd = i;
          }
        }
        for (i = hrefLength - 1; i >= 0; i--) {
          if (timeMax >= href[i].dateDeb) {
            indexCal = i;
          }
        }
        indIndex = []
        for (i = indexCal; i <= indexEnd; i++) {
          indIndex.push(i);
        }
        indexCal = 0;
        indexEnd = indIndex.length - 1;
        map.removeLayer(markers)
        indexEvent = [
          []
        ];
        for (i = 0; i < iconMarkersLength; i++) {
          iconMarkers[i].nbMapEvents = 0;
        }
        var result = getMyInnerLinkContent();
      });

      var dateFormat = "yy-mm-dd",
        from = $(".DateRange-wrapper #from")
        .datepicker({
          autoOpen: false,
          altField: ".datepicker",
          closeText: 'Fermer',
          prevText: 'Précédent',
          nextText: 'Suivant',
          currentText: 'Aujourd\'hui',
          monthNames: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
          monthNamesShort: ['Janv.', 'Févr.', 'Mars', 'Avril', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'],
          dayNames: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
          dayNamesShort: ['Dim.', 'Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.'],
          dayNamesMin: ['D', 'L', 'M', 'M', 'J', 'V', 'S'],
          weekHeader: 'Sem.',
          dateFormat: 'yy-mm-dd',
          showWeek: true,
          firstDay: 1,
          defaultDate: "+1w",
          changeMonth: true,
          minDate: dateDeb,
          maxDate: dateFin,
          numberOfMonths: 1
        })
        .on("change", function() {
          to.datepicker("option", "minDate", getDate(this));
          //var firstDate = new Date(moment(getDate(this), 'yy-mm-dd').day(1));
          if (getDate(this).getDay()) var firstDate = new Date(moment(getDate(this), 'yy-mm-dd').day(1));
          else var firstDate = new Date(moment(getDate(this), 'yy-mm-dd').day(-6));
          from.val(firstDate.getFullYear() + "-" + ("0" + (firstDate.getMonth() + 1)).slice(-2) + "-" + ("0" + firstDate.getDate()).slice(-2));
        }),
        to = $(".DateRange-wrapper #to").datepicker({
          autoOpen: false,
          altField: ".datepicker",
          closeText: 'Fermer',
          prevText: 'Précédent',
          nextText: 'Suivant',
          currentText: 'Aujourd\'hui',
          monthNames: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
          monthNamesShort: ['Janv.', 'Févr.', 'Mars', 'Avril', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'],
          dayNames: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
          dayNamesShort: ['Dim.', 'Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.'],
          dayNamesMin: ['D', 'L', 'M', 'M', 'J', 'V', 'S'],
          weekHeader: 'Sem.',
          dateFormat: 'yy-mm-dd',
          showWeek: true,
          firstDay: 1,
          defaultDate: "+1w",
          changeMonth: true,
          minDate: dateDeb,
          maxDate: dateFin,
          numberOfMonths: 1
        })
        .on("change", function() {
          from.datepicker("option", "maxDate", getDate(this));
          //var lastDate = new Date(moment(getDate(this), 'yy-mm-dd').day(7));
          if (getDate(this).getDay()) var lastDate = new Date(moment(getDate(this), 'yy-mm-dd').day(7));
          else var lastDate = new Date(moment(getDate(this), 'yy-mm-dd').day(0));
          to.val(lastDate.getFullYear() + "-" + ("0" + (lastDate.getMonth() + 1)).slice(-2) + "-" + ("0" + lastDate.getDate()).slice(-2));
        });
      //$(".DateRange-wrapper button").focus();
    }

    function maxDate(element) {
      var elDate = getDate(element);
      if (elDate < dateFin) {
        return elDate;
      }
      else {
        return dateFin;
      }
    }

    function minDate(element) {
      var elDate = getDate(element);
      if (elDate > dateDeb) {
        return elDate;
      }
      else {
        return dateDeb;
      }
    }

    function getDate(element) {
      var date;
      try {
        date = $.datepicker.parseDate(dateFormat, element.value);
      }
      catch (error) {
        date = null;
      }

      return date;
    }

    function setCoordMapInfos(idCoordMapInfos, Options) {
      //$(document).ready(function() {
      $('#' + idCoordMapInfos).iFrameGallery(Options);
      //});
    }
  }

  $.fn.CNLetterParser = function(options) {

    // structuration de corpsLettre
    if ($(this).find('.corpsLettre').length > 0) {
      var corpsLettre = $(this).find('.corpsLettre').first();
      $(this).html(corpsLettre.html());
    }
    $(this).addClass('corpsLettre');
    $(this).attr('id', 'corpsLettre');
    var corpsLettre = $(this);
 

    if (corpsLettre.find('html').length > 0) {
      var contBody = corpsLettre.find('body').html();
      corpsLettre.html(contBody);
    }
    
    if (corpsLettre.hasClass('Brevo')) {
      // 1. Sélectionner la table source et la div cible
      //const tableSource = document.querySelector('#ma-table-source'); // Adaptez le sélecteur
      //const divCible = document.querySelector('#ma-div-cible'); // Adaptez le sélecteur
      // 1. Créer la nouvelle div et l'assigner à la cible
      // 2. Insérer la div juste AVANT la première table
      //Array.from(document.querySelectorAll('table'))[0].before(divCible);
      //const elements = document.querySelector('#filtreData');
      //elements.after(divCible);
      // 2. Insérer la div juste AVANT la première table

      const tableSource = $('table:first');

      const divCible = create_divCible();
      prep_divCible(divCible);
      export_divCible(divCible);
      
      function create_divCible() {
        const divCible = $('<div></div>').attr('id', 'divBrevo');
        tableSource.before(divCible);

        // 2 & 3. Parcourir les cellules (td, th) et déplacer leur contenu non vide
        tableSource.find('td, th').each(function() {
          const cellule = $(this);
          const estVide = $.trim(cellule.text()) === '' && cellule.children().length === 0;

          if (!estVide) {
            cellule.contents().appendTo(divCible);
          }
        });


        // 4. Nettoyage et traitement de #divBrevo
        if (divCible.length) {

          contMotclef(divCible);
          // Protège le flux initial du mot clef dossiers
          const divHTML = divCible.html();
          divCible.html(divHTML.replace('dossier', '<span>dos</span>sier'));
          // Extrait le contenu de toutes les div internes et supprime les balises div parentes (unwrap)
          divCible.find('table').contents().unwrap();
          divCible.find('tbody').remove();
          //autre alternative permettant un traitement individuel de chaque div
          // Récupérer et boucler sur chaque div interne
          divCible.find('div').each(function(index, element) {
            // $(this).contents().unwrap() fait la même chose pour chaque élément
            // Le "!" au début signifie "SI NE CONTIENT PAS"
            if (!$(this).hasClass('Citation')) {
              $(this).replaceWith($(this).contents()); // Supprime la div
              console.log("La div a été supprimée car elle n'avait pas la classe requise.");
            };
          });
          console.log(`div(s) déplacée(s) avec succès !`);
          // supprime la signature Brevo
          divCible.children().slice(-7).remove()
          // Supprime la table source initiale
          tableSource.remove();
        }
        //console.log("create_divCible : divCible : "+ divCible.html())
        return divCible
        function contMotclef(elemCible) {
          //const colMotsClefs = ['ÉDITO', 'L’ÉCHO DES COMITÉS', '* Les initiatives à venir', '* Les initiatives tenues', '* Communiqués, prise de position ...', 'AUTRES INFOS LOCALES', 'NOUS AVONS REÇU...'];
          // 2. Initialiser l'index pour la boucle while
          let index = 0;
          let contBG = 'non défini';

          // 3. Parcourir la collection avec le while
          //while (index < colMotsClefs.length) {
          //const motClef = colMotsClefs[index];
          // Trouver le conteneur de type typeCont contenant uniquement le mot clef motClef (malgré les balises HTML)
          // 1. Sélectionner tous les éléments du DOM
          const $tousLesElements = elemCible.find('p');
          let contexteBrevo_1 = '';
          let contexteBrevo_2 = '';

          // 2. Parcourir les éléments avec jQuery .each()
          $tousLesElements.each(function() {

            const $el = $(this); // Convertit l'élément courant en objet jQuery
            const elCont = $el.text().trim();
            const isVille = 'isVille' == isContVille($el, contBG);
            const isblockGen = 'isblockGen' == isContVille($el, contBG);

            // 3. Traitement conditionnel selon les mots-clés
            if (elCont === 'ÉDITO') {
              contexteBrevo_1 = elCont;
              if ($el.attr('id') == elCont) return false;
              $el.attr('id', elCont); // Assigne l'ID en jQuery
              const elTexteNettoye = $el.text().replace(/ /g, '-');
              $el.closest('table').wrap('<div class=' + elTexteNettoye + '></div>');
              index = 1;

              // 1. Créer le nouvel Édito et l'insérer juste avant $el
              $('<p>', {
                text: 'Édito',
                css: {
                  display: 'none'
                }
                // class: 'no-pdf' // Décommentez si besoin
              }).insertBefore($el);

              // Si vous souhaitez arrêter la boucle après avoir trouvé l'ÉDITO :
              // return false; 
            }
            else if (elCont === 'L’ÉCHO DES COMITÉS') {
              contexteBrevo_1 = elCont;
              if ($el.attr('id') == elCont) return false;
              $el.attr('id', elCont); // Assigne l'ID en jQuery
              const elTexteNettoye = $el.text().replace(/ /g, '-');
              $el.closest('div').addClass(elTexteNettoye);
              index = 2;

              // 1. Remplacer le contenu par le texte brut
              // 2. Ajouter les classes d'un coup
              // 3. Envelopper tout le contenu texte fraîchement injecté dans une balise <strong>
              $el.text("L’ÉCHO DES COMITÉS")
                .addClass("rubrique-new echo isNotCity no-page-break-after")
                .wrapInner('<strong></strong>')
                .removeAttr('style');
              // Entoure l'élément avec une nouvelle DIV


              // 1 & 3. Créer le nouvel élément Sommaire et l'insérer juste avant $el
              $('<p>', {
                id: 'Sommaire',
                text: 'Sommaire',
                css: {
                  display: 'none'
                }
                // class: 'no-pdf' // Décommentez si vous souhaitez réactiver la classe
              }).insertBefore($el);
            }
            else if (elCont === 'LA CITATION DE LA SEMAINE') {

              if ($el.attr('id') == elCont) return false;
              $el.attr('id', elCont); // Assigne l'ID en jQuery
              //const elTexteNettoye = $el.text().replace(/ /g, '-');
              $el.closest('div').addClass('Citation');

            }
            else if (elCont === '* Les initiatives à venir') {
              contexteBrevo_2 = elCont;
              contBG = quelBG($el)
              if ($el.attr('id') == elCont) return false;
              $el.attr('id', elCont); // Assigne l'ID en jQuery
              const elTexteNettoye = $el.text().replace(/ /g, '-');
              $el.closest('div').addClass(elTexteNettoye);
              index = 3;

              // 1. Remplacer le contenu texte
              // 2. Ajouter les classes d'un coup
              // 3. Envelopper le texte inséré dans une balise <strong>
              $el.text("* Les initiatives à venir...")
                .addClass("markerGroupDebTitle isNotCity no-page-break-after")
                .wrapInner('<strong></strong>')
                .removeAttr('style');

              // 1 & 3. Créer le nouvel élément avec ses classes/styles et l'insérer juste avant $el
              $('<p>')
                .addClass("markerGroupDeb rubrique-new echo-titre-1 isNotCity")
                .css('display', 'none')
                // .addClass("no-pdf") // Décommentez si besoin
                .insertBefore($el);
            }
            else if (elCont === '* Les initiatives tenues') {
              contBG = quelBG($el)
              if ($el.attr('id') == elCont) return false;
              $el.attr('id', elCont); // Assigne l'ID en jQuery
              const elTexteNettoye = $el.text().replace(/ /g, '-');
              $el.closest('div').addClass(elTexteNettoye);
              index = 4;

              $el.text("* Les initiatives tenues...")
                .addClass("markerGroupDebTitle isNotCity no-page-break-after")
                .wrapInner('<strong></strong>')
                .removeAttr('style');

              $('<p>')
                .addClass("markerGroupDeb rubrique-new echo-titre-2 isNotCity")
                .css('display', 'none')
                .insertBefore($el);
              if ('* Les initiatives à venir' != contexteBrevo_2) {
                $('<p>')
                  .addClass("markerGroupDeb rubrique-new echo-titre-1 isNotCity")
                  .css('display', 'none')
                  .insertBefore($el);
                $('<p>')
                  .addClass("markerGroupDebTitle isNotCity")
                  .css('display', 'none')
                  .insertBefore($el);
                console.log("'* Les initiatives tenues...' : La valeur '* Les initiatives à venir' n'est pas dans contexteBrevo_2 !");
              }
              else {
                console.log("'* Les initiatives tenues...' : La valeur '* Les initiatives à venir' est dans contexteBrevo_2 !");
              }
              contexteBrevo_2 = elCont;
            }
            else if (elCont === '* Communiqués, prise de position ...') {
              contBG = quelBG($el)
              if ($el.attr('id') == elCont) return false;
              $el.attr('id', elCont); // Assigne l'ID en jQuery
              const elTexteNettoye = $el.text().replace(/ /g, '-');
              $el.closest('div').addClass(elTexteNettoye);
              index = 5;

              $el.text("* Communiqués, prise de position...")
                .addClass("markerGroupDebTitle isNotCity no-page-break-after")
                .wrapInner('<strong></strong>')
                .removeAttr('style');

              $('<p>')
                .addClass("markerGroupDeb rubrique-new echo-titre-3 isNotCity")
                .css('display', 'none')
                .insertBefore($el);
              if ('* Les initiatives à venir' != contexteBrevo_2) {
                $('<p>')
                  .addClass("markerGroupDeb rubrique-new echo-titre-2 isNotCity")
                  .css('display', 'none')
                  .insertBefore($el);
                $('<p>')
                  .addClass("markerGroupDebTitle isNotCity")
                  .css('display', 'none')
                  .insertBefore($el);
                console.log("'* Communiqués, prise de position...' : La valeur '* Les initiatives tenues...' n'est pas dans contexteBrevo_2 !");
              }
              else {
                console.log("'* Communiqués, prise de position...' : La valeur '* Les initiatives tenues...' est dans contexteBrevo_2 !");
              }
              contexteBrevo_2 = elCont;
            }
            else if (elCont === 'AUTRES INFOS LOCALES') {
              contBG = quelBG($el)
              if ($el.attr('id') == elCont) return false;
              $el.attr('id', elCont); // Assigne l'ID en jQuery
              const elTexteNettoye = $el.text().replace(/ /g, '-');
              $el.closest('div').addClass(elTexteNettoye);
              index = 6;
              /*$el.addClass("markerGroupDeb rubrique-new autres isNotCity page-break-before")
                .removeAttr('style');*/
              $el.text("AUTRES INFOS LOCALES")
                .addClass("markerGroupDebTitle isNotCity no-page-break-after")
                .wrapInner('<strong></strong>')
                .removeAttr('style');

              $('<p>')
                .addClass("markerGroupDeb rubrique-new autres isNotCity")
                .css('display', 'none')
                .insertBefore($el);
                
              if ('* Communiqués, prise de position ...' != contexteBrevo_2) {
                $('<p>')
                  .addClass("markerGroupDeb rubrique-new echo-titre-3 isNotCity")
                  .css('display', 'none')
                  .insertBefore($el);
                $('<p>')
                  .addClass("markerGroupDebTitle isNotCity")
                  .css('display', 'none')
                  .insertBefore($el);
                console.log("'AUTRES INFOS LOCALES' : La valeur '* Communiqués, prise de position...' n'est pas dans contexteBrevo_2 !");
              }
              else {
                console.log("'AUTRES INFOS LOCALES' : La valeur '* Communiqués, prise de position...' est dans contexteBrevo_2 !");
              }
              contexteBrevo_2 = elCont;
            }
            else if (elCont === 'NOUS AVONS REÇU...') {
              contexteBrevo_1 = elCont;
              if ($el.attr('id') == elCont) return false;
              $el.attr('id', elCont); // Assigne l'ID en jQuery
              const elTexteNettoye = $el.text().replace(/ /g, '-');
              $el.closest('div').addClass(elTexteNettoye);
              index = 7;
              $el.addClass("rubrique-new reçu isNotCity no-page-break-after")
                .removeAttr('style');


              $('<p>', {
                id: 'Dossier',
                text: 'Dossier',
                css: {
                  display: 'none'
                }
              }).insertBefore($el);
            }
            //expression régulière pour savoir si une chaîne de caractères commence bien par * et se termine par ...
            else if (/^\*.*\.\.\.$/.test(elCont)) {
              contexteBrevo_2 = elCont;
              if ($el.attr('id') == elCont) return false;
              $el.attr('id', elCont); // Assigne l'ID en jQuery
              const elTexteNettoye = $el.text().replace(/ /g, '-');
              $el.closest('div').addClass(elTexteNettoye);
              index = 6;

              const elContNettoye = elCont.replace(/^\s*\*/, " *")      // un seul espace devant *
                                          .replace(/\s+\.\.\.$/, "..."); // aucun espace devant ...
              $el.text(elContNettoye)
                .addClass("rubrique-new reçu sous-titre-1 brevo-3-1 isNotCity no-break-inside")
                .wrapInner('<strong></strong>')
                .removeAttr('style');
              $el.find('strong').removeAttr('style')
            }
            /*else if (elCont === '* Santé environnementale ...') {
              contexteBrevo_2 = elCont;
              if ($el.attr('id') == elCont) return false;
              $el.attr('id', elCont); // Assigne l'ID en jQuery
              const elTexteNettoye = $el.text().replace(/ /g, '-');
              $el.closest('div').addClass(elTexteNettoye);
              index = 6;

              $el.text("* Santé environnementale...")
                .addClass("rubrique-new reçu sous-titre-1 brevo-3-1 isNotCity no-break-inside")
                .wrapInner('<strong></strong>')
                .removeAttr('style');
              $el.find('strong').removeAttr('style')
            }
            else if (elCont === '* Invitation ...') {
              contexteBrevo_2 = elCont;
              if ($el.attr('id') == elCont) return false;
              $el.attr('id', elCont); // Assigne l'ID en jQuery
              const elTexteNettoye = $el.text().replace(/ /g, '-');
              $el.closest('div').addClass(elTexteNettoye);
              index = 6;

              $el.text("* Invitation...")
                .addClass("rubrique-new reçu sous-titre-1 brevo-3-1 isNotCity no-break-inside")
                .wrapInner('<strong></strong>')
                .removeAttr('style');
              $el.find('strong').removeAttr('style')
            }
            else if (elCont === '* Communiqué, déclaration ...') {
              contexteBrevo_2 = elCont;
              if ($el.attr('id') == elCont) return false;
              $el.attr('id', elCont); // Assigne l'ID en jQuery
              const elTexteNettoye = $el.text().replace(/ /g, '-');
              $el.closest('div').addClass(elTexteNettoye);
              index = 6;

              $el.text("* Communiqué, déclaration...")
                .addClass("rubrique-new reçu sous-titre-1 brevo-3-1 isNotCity no-break-inside")
                .wrapInner('<strong></strong>')
                .removeAttr('style');
              $el.find('strong').removeAttr('style')
            }*/
            else if (elCont === 'CULTURE' || elCont === 'Culture') {
              contexteBrevo_1 = 'CULTURE';
              if ($el.attr('id') == elCont) return false;
              $el.attr('id', elCont); // Assigne l'ID en jQuery
              const elTexteNettoye = $el.text().replace(/ /g, '-');
              $el.closest('div').addClass(elTexteNettoye);
              index = 7;
              $el.addClass("rubrique-new culture isNotCity no-page-break-after")
              $el.removeAttr('style');
            }
            else if (isVille || isblockGen) {
              if ($el.attr('id') == elCont) return false;
              $el.attr('id', elCont); // Assigne l'ID en jQuery
              const elTexteNettoye = $el.text().replace(/ /g, '-');
              $el.closest('div').addClass(elTexteNettoye);
              // Remplace el.parentElement.parentEle"ment.parentElement par un .closest() ou .parents() si la structure est fixe
              const bgColor = $el.closest('tr').css('background-color') || $el.parents().eq(2).css('background-color');

              $el.text(elCont).wrapInner('<strong></strong>');
              defContBrevo($el);
              if (isVille) $el.attr('id', elCont).addClass("isCity");
              else $el.attr('id', elCont).addClass("isNotCity");
            }
            else {
            //else if (contexteBrevo_1 == 'NOUS AVONS REÇU...') {
              $el.addClass("isAutre");
              defContBrevo($el);
            }
          })
          return;

          function isContVille(el, contCSS) {
            // Option 1
            // Vérifie si le elCont est celui d'une ville
            // Expression régulière (Regex) :
            // ne contient que des caractères majuscule ou des espaces
            //const regex = /^[A-Za-zÀ-ÿ\s]+$/;
            //const regex = /^[A-ZÀ-Ÿ0-9\s()]+$/;
            //const regex = /^(?:(?!\*)[A-Za-zÀ-ÖØ-öø-ÿ0-9 '()]+|[A-ZÀ-Ÿ0-9\s'()]+)$/
            const regex_ville = /^.+\s*\(\s*(\d{2,3}|2[AB])\s*\)$/i;
            const regex_blockGen = /^[\p{L}\s.,;:!?'"()\-–—]+$/

            // Option 2
            // Vérifie si le elCont est celui d'une ville
            // Expression régulière (Regex) :
            // ^.+  -> Commence par un ou plusieurs caractères
            // \s+  -> Suivi d'un ou plusieurs espaces
            // \(   -> Parenthèse ouvrante
            // \d{2}   -> deux chiffres à l'intérieur des parenthèses
            // \)   -> Parenthèse fermante (le $ indique la fin de la chaîne)
            //const regex = /^.+\s+\(\d{2}\)$/;
            const elCont = el.text().trim();
            const elColor = quelBG(el);
            //const isVille = regex.test(elCont);
            const isVille = regex_ville.test(elCont);
            //const isblockGen = regex_blockGen.test(elCont);
            const isblockGen = true;
            const isColor = elColor == contCSS;
            if (isVille) {
              if (isColor) {
                console.log("isContVille Ville trouvée : " + elCont + " elColor : " + elColor + " contCSS" + contCSS);
                return 'isVille';
              }
            }
            else
            if (isblockGen) {
              if (isColor) {
                console.log("isContVille blockGen trouvée: " + elCont + " elColor : " + elColor + " contCSS" + contCSS);
                return 'isblockGen';
              }
            }
            else return 'inconnu';
          };

          function quelBG($element) {
            var couleurTrouvee = null;

            // .find('*') parcourt toute la descendance dans l'ordre du DOM
            $element.find('*').each(function() {
              var bg = $(this).css('background-color');

              // On vérifie si la couleur est définie et n'est pas transparente
              if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') {
                couleurTrouvee = bg;
                return false; // Coupe la boucle .each() immédiatement
              }
            });

            return couleurTrouvee;
          }          

  function defContBrevo($el) {
  const elCont = $el.text().trim();
  switch (contexteBrevo_1) {
    case 'EDITO':
      break;
    case 'L’ÉCHO DES COMITÉS':
      switch (contexteBrevo_2) {
        case '* Les initiatives à venir':
          if (!$el.hasClass('isAutre')) {
          $el.attr('id', elCont).addClass("brevo-2-1 no-break-inside");
          $el.css('background-color','#9A26CA')
          $el.css('color','white')
          }
          else {
            if ($el.find('strong').length > 0) {
              $el.addClass("brevo-2-1-1 no-break-inside");
            }
            $el.removeClass('isAutre');
          }
          break;
        case '* Les initiatives tenues':
          if (!$el.hasClass('isAutre')) {
            $el.attr('id', elCont).addClass("brevo-2-2 no-break-inside");
            $el.css('background-color', '#2DAD25')
            $el.css('color', 'white')
          }
          else {
            if ($el.find('strong').length > 0) {
              $el.addClass("brevo-2-2-1 no-break-inside");
            }
            $el.removeClass('isAutre');
          }
          break;
        case '* Communiqués, prise de position ...':
          if (!$el.hasClass('isAutre')) {
          $el.attr('id', elCont).addClass("brevo-2-3 no-break-inside");
          $el.css('background-color','#D0465D')
          $el.css('color','white')
          }
          else {
            if ($el.find('strong').length > 0) {
              $el.addClass("brevo-2-3-1 no-break-inside");
            }
            $el.removeClass('isAutre');
          }
          break;
        case 'AUTRES INFOS LOCALES':
          if (!$el.hasClass('isAutre')) {
          $el.attr('id', elCont).addClass("brevo-2-4 no-break-inside");
          $el.css('background-color','#4294CF')
          $el.css('color','white')
          }
          else {
            if ($el.find('strong').length > 0) {
              $el.addClass("brevo-2-4-1 no-break-inside");
            }
            $el.removeClass('isAutre');
          }
          break;
      }
      break;
    case 'NOUS AVONS REÇU...':
      if (/^\*.*\.\.\.$/.test(contexteBrevo_2)) {
        $el.filter(function() {
          return $(this).find('span').filter(function() {
            const attrStyle = $(this).attr('style') || '';
            // Cherche le texte "color" suivi de "rgb(0,128,0)" avec ou sans espaces, ou "green"
            return /color\s*:\s*rgb\(\s*0\s*,\s*128\s*,\s*0\s*\)/i.test(attrStyle) || /background-color\s*:\s*rgb\(\s*28\s*,\s*153\s*,\s*30\s*\)/i.test(attrStyle) ||
              /color\s*:\s*green/i.test(attrStyle);
          }).length > 0;
        }).addClass("brevo-3-2 no-break-inside");
        $el.find('strong span').removeAttr('style')
      }
      /*switch (contexteBrevo_2) {
    
        case '* Santé environnementale ...':
          $el.filter(function() {
            return $(this).find('span').filter(function() {
              const attrStyle = $(this).attr('style') || '';
              // Cherche le texte "color" suivi de "rgb(0,128,0)" avec ou sans espaces, ou "green"
              return /color\s*:\s*rgb\(\s*0\s*,\s*128\s*,\s*0\s*\)/i.test(attrStyle) || /background-color\s*:\s*rgb\(\s*28\s*,\s*153\s*,\s*30\s*\)/i.test(attrStyle) ||
                /color\s*:\s*green/i.test(attrStyle);
            }).length > 0;
          }).addClass("brevo-3-2 no-break-inside");
          $el.find('strong span').removeAttr('style')
          break;
        case '* Invitation ...':
          $el.filter(function() {
            return $(this).find('span').filter(function() {
              const attrStyle = $(this).attr('style') || '';
              // Cherche le texte "color" suivi de "rgb(0,128,0)" avec ou sans espaces, ou "green"
              return /color\s*:\s*rgb\(\s*0\s*,\s*128\s*,\s*0\s*\)/i.test(attrStyle) || /background-color\s*:\s*rgb\(\s*28\s*,\s*153\s*,\s*30\s*\)/i.test(attrStyle) ||
                /color\s*:\s*green/i.test(attrStyle);
            }).length > 0;
          }).addClass("brevo-3-2 no-break-inside");
          //console.log('Invitation text : ' + $el.text());
          //console.log('Invitation color : ' + $el.find('strong span').attr('color'));
          $el.find('strong span').removeAttr('style')
          break;
        case '* Communiqué, déclaration ...':
          $el.filter(function() {
            return $(this).find('span').filter(function() {
              const attrStyle = $(this).attr('style') || '';
              // Cherche le texte "color" suivi de "rgb(0,128,0)" avec ou sans espaces, ou "green"
              return /color\s*:\s*rgb\(\s*0\s*,\s*128\s*,\s*0\s*\)/i.test(attrStyle) || /background-color\s*:\s*rgb\(\s*28\s*,\s*153\s*,\s*30\s*\)/i.test(attrStyle) ||
                /color\s*:\s*green/i.test(attrStyle);
            }).length > 0;
          }).addClass("brevo-3-2 no-break-inside");
          //console.log('Invitation text : ' + $el.text());
          //console.log('Invitation color : ' + $el.find('span').attr('color'));
          $el.find('strong span').removeAttr('style')
          break;
     }*/
      break;
    case 'CULTURE':
  }
  return;
}
};
      };
      
      function prep_divCible(divCible) {
        divCible.contents().unwrap();

        /// 1. Récupérer tous les <p> de la page
        //const paragraphes = document.querySelectorAll('p');

        // 2. Extraire les 6 derniers et les supprimer
        //Array.from(paragraphes).slice(-6).forEach(p => p.remove());

        // Récupère toutes les images
        //const toutesLesImages = corpsLettre.find('img');

        // Vérifie qu'il y a au moins une image pour éviter une erreur
        /*if (toutesLesImages.length > 0) {
          // La dernière image se trouve à l'index (longueur - 1)
          const derniereImg = toutesLesImages[toutesLesImages.length - 1];
          derniereImg.remove();
        }*/

        $('.corpsLettre img').each(function(index, element) {
          const img = $(this); // Récupère l'attribut src
          const srcOriginal = img.attr('src'); // Récupère l'attribut src
          if (srcOriginal !== "https://img.mailinblue.com/8963076/images/content_library/original/6a5e5c8662f042e7fe2f9e84.jpg") {
            console.log('Image ' + index + ' : ' + srcOriginal);
            const wrapper = document.createElement('div');
            wrapper.className = 'VignetteBR center';
            wrapper.style.alignItems = 'center';

            // Injecter la structure HTML souhaitée à l'intérieur
            wrapper.innerHTML = `
        <div class="divImg" style="max-width: 400px;" align="center">
            <img class="skip-lazy" src="${srcOriginal}" />
        </div>
        <!--div class="divText">
        </div>-->`;

            // 4. Remplacer l'ancienne image par la nouvelle structure
            img.replaceWith(wrapper);
          };
        });
        $('.isCity').each(function() {
        
          // supprime les espaces parasites autour des parenthèses du n° de département
          this.textContent = this.textContent.replace(/\s*\(\s*([^()]*?)\s*\)/g, ' ($1)');
          
          var $start = $(this);
      
          var endSelector = '.isCity, .markerGroupDeb, #Dossier';
          var $end = $start.nextAll(endSelector).first();

          if ($end.length) {
            var $between = $start.nextUntil($end);

            // Exemple : regrouper dans un sous-div à l’intérieur du même conteneur
            if ($between.length) {
              $between.wrapAll('<div class="contCity isNotCity no-break-inside no-page-break-before"></div>');
            }
          }
        });
        /*$('.contCity p').each(function() {
          const fw = $(this).css('font-weight');
          if (fw === 'bold' || parseInt(fw, 10) >= 700 || $(this).find('strong').length) {
            console.log('Ce P est en gras', this);
            $(this).addClass("brevo-3-2 no-break-inside");
          }
        });*/

        $('.brevo-3-2').each(function() {
          var $start = $(this);
      
          var endSelector = '.brevo-3-2, [id="* Communiqué, déclaration ..."], #Culture';
          var $end = $start.nextAll(endSelector).first();

          if ($end.length) {
            var $between = $start.nextUntil($end);

            // Exemple : regrouper dans un sous-div à l’intérieur du même conteneur
            if ($between.length) {
              $between.wrapAll('<div class="contbrevo-3-2 no-break-inside no-page-break-before"></div>');
            }
          }
        });

        // Sélectionne les éléments intermédiaires, y ajoute #Culture, puis englobe le tout
        // true si un élément avec id="CULTURE" existe
        if ($('#CULTURE').length > 0) {
           $('#Culture').nextUntil('#divBrevo').addBack().wrapAll('<div id="debCulture"></div id="finCulture">');
           $('[id="* Communiqué, déclaration ..."]').nextUntil('#debCulture').addBack().wrapAll('<div id="debCommuniqué"></div id="finCommuniqué">');
           $('[id="NOUS AVONS REÇU..."]').nextUntil('#debCulture').addBack().wrapAll('<div id="debReçu"></div id="finReçu">');
        } else {
           $('[id="* Communiqué, déclaration ..."]').nextUntil('#divBrevo').addBack().wrapAll('<div id="debCommuniqué"></div id="finCommuniqué">');
           $('[id="NOUS AVONS REÇU..."]').nextUntil('#divBrevo').addBack().wrapAll('<div id="debReçu"></div id="finReçu">');
        }
        $('#debReçu').nextUntil('#divBrevo').addBack().wrapAll('<div id="contReçuCulture"></div id="finReçuCulture">');
        
        //$('[id="* Santé environnementale ..."]').nextUntil('[id^="* "]').addBack().wrapAll('<div id="debSantéEnv"></div id="finSantéEnv">');
        //$('[id="* Invitation ..."]').nextUntil('[id^="* "]').addBack().wrapAll('<div id="debInvitation"></div id="finInvitation">');
        

       
        // 1. Récupérer le <p> qui contient "Semaine"
        let dateFromDiv = $('p:contains("Semaine")').first();
        // 2. reformate la Semaine et retour le résultat dans un nouveau <div>
        const dateFromDivNew = dateReform(dateFromDiv)
        // 2. Remplacer le <p> de départ par ce nouveau <div>
        $('#ÉDITO').before(dateFromDivNew);
        
        function dateReform(dateFromDiv) {
          const texte = dateFromDiv.text().trim();
          //var texte = $p.text().trim();
          // ex : "Semaine 41 du 5 au 11 octobre 2026"

          // 3. Extraire les infos avec une regex
          var m = texte.match(/Semaine\s+(\d+)\s+du\s+(.*?)\s+au\s+(.*?)$/);
          if (m) {
            var numSemaine = m[1]; // "41"
            var debutJour = m[2]; // "5"
            var finTexte = m[3]; // "11 octobre 2026"

            var htmlBlock =
              "<p>L'info de la semaine " + numSemaine + "</p><p>du " + debutJour + " au " + finTexte + "</p>";

            // 4. Créer le nouveau div
            var $div = $('<div id="blocDate">').html(htmlBlock);

            return $div
          };
        };
        
        // Suppression de la Bannière de Michèle Leflon dans Brevo
        $('.corpsLettre').find('p').slice(-7).remove();
        /*function netContHTML(elCont) {
          // textContent ignore les balises HTML, .trim() enlève les espaces/retours à la ligne superflus
          return texteBrut = elCont.textContent ? elCont.textContent.trim() : '';
        };*/
};
      
      function export_divCible(divCible) {
        const corpsLettreHTML = corpsLettre.html();
        // mise en forme de la div et suppression des deux premières lignes avant minification pour l'exportation 
        corpsLettre.html(corpsLettreHTML
          .replace(/><(p|h\d|div|table|title|style)/g, '>\n<$1')
          .replace(/<(p|h\d|div|table)(.*?)><br><\n\1>/g, '')
          .replace(/<br\s*\/?>/gi,'<span style="display:block"></span>')
        );
        corpsLettre.removeClass('Brevo')
        corpsLettre.removeAttr('id')
        /* 4. Inclure le clone à la fin de l'élément d'origine
        /corpsLettre.append($clone);
        /$('#corpsLettre-clone').css('display','none')*/

        const codeComplet = corpsLettre.prop('outerHTML');
        const blob = new Blob([codeComplet], {
          type: 'text/html;charset=utf-8'
        });
        const url = URL.createObjectURL(blob);

        const lien = document.createElement('a');
        lien.href = url;
        lien.download = 'corpsLettre.html';
        lien.click();

        URL.revokeObjectURL(url);
        $('.corpsLettre').append(divCible);
      };

    };
    //return;

    var curElem = corpsLettre.children().first();

    var banDiv = $('<div class="allBans"/>')
    corpsLettre.prepend(banDiv)
    curElem = fillBan(banDiv, curElem, 'Édito', $(this));

    var banDiv = $('<div class="Edito" />').insertAfter(banDiv);
    curElem = fillDiv(banDiv, curElem, 'Sommaire', $(this));

    var banDiv = $('<div class="sumComité" />').insertAfter(banDiv);
    curElem = fillDiv(banDiv, curElem, 'écho des comités', $(this));

    var banDiv = $('<div id="idInfosComités" />').insertAfter(banDiv);

    var banDiv = $('<div class="infosComités" />').insertAfter(banDiv);
    curElem = fillDiv(banDiv, curElem, 'Dossier', $(this));

    var banDiv = $('<div class="infoDoc" />').insertAfter(banDiv);
    curElem = fillDiv(banDiv, curElem, 'Toutes les infos sur le site de la Coordination Nationale', $(this));

    var banDiv = $('<div class="coordCN" />').insertAfter(banDiv);
    curElem = fillDiv(banDiv, curElem, '', $(this));

    // recherche d'un commentaire infosComités
    //var infosComités = $(this).find('.infosComités').first();
    //var curElem = infosComités.children().first();
    //InfosComitésCom = curElem.html();
    InfosComitésCom = "";

    // structuration de infosComités
    var infosComités = $(this).find('.infosComités').first();
    var curElem = infosComités.children().first();

    if (typeof options === 'undefined') {
      for (i = 1; i <= 2; i++) {
        var banDiv = $('<div class="groupmarker-' + i.toString() + '" />').insertAfter(curElem);
        curElem = banDiv.next();
        //var keyStr = '';
        //if (i == 1) keyStr = 'Autres infos locales';
        curElem = fillDiv(banDiv, curElem, 'Autres infos locales', infosComités);
        // structuration de echoCom
        if (i == 1) fillComitéDiv(infosComités.find('.groupmarker-' + i.toString()).first(), "infoComité marker-" + i.toString());
        else fillComitéDiv(infosComités.find('.groupmarker-' + i.toString()).first(), "infoComité marker-" + i.toString() + " AutresInfosLocales");
        // marker-0  pour Coordination
        changeMarker('Coordination', 'marker-' + i.toString(), 'marker-0', infosComités);
      };
    }
    else {
      for (i = 1; i < options.length; i++) {
        var banDiv = $('<div class="groupmarker-' + i.toString() + '" />').insertAfter(curElem);
        curElem = banDiv.next();
        //var keyStr = 'markerGroupDeb';
        curElem = fillDiv(banDiv, curElem, 'markerGroupDeb', infosComités);
        // structuration de echoCom
        fillComitéDiv(infosComités.find('.groupmarker-' + i.toString()).first(), "infoComité marker-" + i.toString());
        // marker-0  pour Coordination
        changeMarker('Coordination', 'marker-' + i.toString(), 'marker-0', infosComités);
        var curLast = curElem.nextAll().last();
        var curLastIsMarker = curLast.hasClass("marker-" + i.toString());
        if (curLastIsMarker) break;
      };
    }
    // ajout des images
    fillPictures();

    const sdfieldTest = $(this).find('sdfield').first().css('display', 'none')
    $(this).find('sdfield').first().css('display', 'none')
    //$(this).find('sdfield').first().classList.add("no-pdf")
   

    function fillDiv(curDiv, curElem, strKey, _this) {
      if (strKey != '') strKeyElem = _this.find('.' + strKey.replace(/\s/g, '.'));
      var strKeyComp = strKey.replace(/[\n\r]+/g, '').replace(/\s/g, '').toLowerCase();
      //var curNextAll = curElem.nextUntil(_this.last());
      var curNextAll = curElem.nextAll();
      curElem.appendTo(curDiv);
      curNextAll.each(function() {
        //if( typeof strKeyElem === 'undefined' || typeof strKeyElem === 'object') {
        if (strKeyElem.length == 0) {
          var curHtmk = $(this).html().replace(/[\n\r]+/g, '').replace(/\s/g, '').toLowerCase();
          if (!$(this).hasClass('disregard') && strKey != '' && $(this).prop("tagName") != "UL" && curHtmk.search(strKeyComp) > -1 && curHtmk.search("page") == -1) {
            curElem = $(this);
            return false;
          };
        }
        else if ($(this).hasClass(strKey)) {
          curElem = $(this);
          return false;
        }
        $(this).appendTo(curDiv);
      });
      curDiv.find('br').each(function() { // For each element
        if ($(this).text().trim() === '')
          $(this).remove(); // is it is empty, it removes it
      });
      return curElem;
    };

    function fillBan(curDiv, curElem, strKey, _this) {

      var nextElem = fillDiv(curDiv, curElem, strKey, _this);

      var infoWeek = [];
      curDiv.find('b').each(function() { // For each element
        if ($(this).text().trim() !== '')
          infoWeek.push($(this).text());
      });
      if (infoWeek.length != 3) {
        infoWeek = [];
        infoWeek.push("L'INFO");
        var num = $('.corpsLettreWeek li:contains(Semaine:)');
        if (num.length == 0) num = $('.corpsLettreWeek li:contains(Semaines:)');
        if (num.length > 0) infoWeek.push('Semaine' + num.text().substr(8))
        var dates = $('.corpsLettreWeek li:contains(Dates:)');
        if (dates.length > 0) infoWeek.push(dates.text().substr(6))
      }

      if ($('.corpsLettrePDF  a').length > 0) {

        // Récupérer le texte de l'élément jQuery
        var hrefTexte = $('.corpsLettrePDF  a').attr('href');
      
        if (hrefTexte.substring(0, 4) == 'http') {
          var curHTML = '<a href="' + $('.corpsLettrePDF  a').attr('href') + '"><img style="float: right; width: 40px;" border="0" data-original-width="98" src="https://1.bp.blogspot.com/-fPuNmgIRUKs/XbbUdRTf-BI/AAAAAAAAkSs/fBtJBo3fYgQUxPnZkZB43xiqgYxT67boACLcBGAsYHQ/s1600/pdf%2Bicon-2.jpg" data-original-height="122"/></a>';
        }
        else {
         var curHTML = '<a id="monBoutonPdf" href="' + 'Lien Html2Pdf' + '"><img style="float: right; width: 40px;" border="0" data-original-width="98" src="https://philquand.github.io/Javascript/Blog-widgets/Collectif%20Sant%C3%A9%2037/Ressources/imprimante.png" data-original-height="122"/></a>';
         //$('.corpsLettrePDF  a').attr('id', 'monBoutonPdf');
         $(document).ready(function() {
           const HTML2pdf = false;

           // 1. Récupérer l'élément DOM natif (en extrayant l'élément de jQuery)
           const elementDLink = $('#monBoutonPdf');

           const btData = $('#btData');
           const btDataHTML = btData.text();
           elementDLink.on('click', function() {

             if (btDataHTML == "Données") {
               $('#btData').html('Carte');
               $('.dispInfoMap').css('display', 'none')
               //$('.dispInfoMap').classList.add("no-pdf")
               $('.infosComités').css('display', 'block')
             };

             if (HTML2pdf) {
               // 2. Sélectionner l'élément à exporter
               var element = document.getElementById('HTML2pdf');

               // 2. Définir des options neuves et isolées
               var opt = {
                 margin: 10,
                 filename: 'export.pdf',
                 image: {
                   type: 'jpeg',
                   quality: 0.98
                 },
                 html2canvas: {
                   scale: 2,
                   useCORS: true,
                   logging: false // Évite de surcharger la console au second appel
                 },
                 jsPDF: {
                   unit: 'mm',
                   format: 'a4',
                   orientation: 'portrait'
                 }
               };

               const elementToHide = $('.no-pdf');

               // 3. Masquer temporairement les éléments internes indésirables
               //$('#btData, #monBoutonPdf img').css('visibility', 'hidden');
               elementToHide.hide();
               // 4. Utiliser une NOUVELLE instance vierge (html2pdf().set...)
               html2pdf().set(opt).from(element).save().then(function() {
                 // 5. Réafficher les boutons une fois le PDF généré
                 //$('#btData, #monBoutonPdf img').css('visibility', 'visible');
                 elementToHide.show()
                 if (btDataHTML == "Données") {
                   $('#btData').html('Données');
                   $('.dispInfoMap').css('display', 'block')
                   //map.invalidateSize();
                   $('.infosComités').css('display', 'none')
                 };
               }).catch(function(err) {
                 console.error("Erreur lors de la génération :", err);
                 // Sécurité : Réafficher les boutons même s'il y a eu un bug
                 //$('#btData, #monBoutonPdf img').css('visibility', 'visible');
                 elementToHide.show()
               });
             }
             else {
               window.print(); // Ouvre la boîte de dialogue système "Enregistrer au format PDF"
               if (btDataHTML == "Données") {
                 $('#btData').html('Données');
                 $('.dispInfoMap').css('display', 'block')
                 //map.invalidateSize();
                 $('.infosComités').css('display', 'none')
               };
             }
           });
         })        
        }
      }
      else var curHTML = '';
      if (infoWeek.length == 3) curHTML += '<div style="display: flex; flex-wrap: nowrap; justify-content: space-between; align-items: flex-end;" data-summary="no"><img border="0" style="width: 400px; max-width: 40%;" id="banCoord" alt="banCoord.png" src="https://4.bp.blogspot.com/-WgwJsMGzYPE/WkoKfP1TJDI/AAAAAAAAAG0/7vLne-Wtd3cjxFK4Qm-NOJPFBeWShhlKwCLcBGAs/s400/AE8A2A5A-3BDA-4D84-82D5-B34D7215D364.png" class="banInfos" width="400px"/><div><p style="text-align: center;"><span style="font-size: 24pt; font-family: ' + "'Century Schoolbook'" + ', serif; color: #0070c0;">L’INFO</span><br/><span style="font-size: 20pt; font-family: ' + "'Century Schoolbook'" + ', serif; color: #0070c0;">' + infoWeek[1] + '</span><br/><span style="font-size: 20pt; font-family: ' + "'Century Schoolbook'" + ', serif; color: #0070c0;">' + infoWeek[2] + '</span></p></div></div>';

      curDiv.html(curHTML);

      //if ($('.corpsLettreWeek').length > 0) $('.corpsLettreWeek').css('display', 'none');
      if ($('.corpsLettrePDF').length > 0) $('.corpsLettrePDF').css('display', 'none');
      //if ($('.corpsLettrePDF').length > 0) $('.corpsLettrePDF').classList.add("no-pdf");

      return nextElem;
    };

    function fillComitéDiv(curDiv, curClass) {
      var curCity = '';
      //var curNextAll = curDiv.children().first().nextAll();
      var curNextAll = curDiv.children();
      curNextAll.each(function() {
        if (isCurCity($(this))) {
          //console.log($(this).find('b').html());
          if ($(this).find('.isCity').length == 0) $(this).find('b').wrap('<span />');
          curCity = $(this).wrap('<div class="' + curClass + '" />').parent();
          //curCity = $(this).find('b').wrap('<span />').wrap('<div class="' + curClass + '" />').parent();
          formCurCity(curCity);
        }
        else if (curCity !== '') $(this).appendTo(curCity);
        else  if (!$(this).hasClass("markerGroupDeb")) InfosComitésCom += $(this).prop("outerHTML");
      });

      function isCurCity(curTest) {
        if (curTest.hasClass('isNotCity')) return false;
        var testIsCity = curTest.hasClass('isCity');
        if (curTest.hasClass('isCity')) return true;
        var htmlTest = curTest.html();
        var attrTest = curTest.attr("style");
        var attrTestBg = curTest.attr("bgcolor");
        var htmlTestIs = (htmlTest.search('background:') > -1 && htmlTest.search('background: transparent') == -1 && htmlTest.search('background:  transparent') == -1) || (htmlTest.search('background-color:') > -1 && htmlTest.search('background-color: transparent') == -1 && htmlTest.search('background-color:  transparent') == -1)
        var attrTestIs = typeof attrTest !== 'undefined' && (((attrTest.indexOf("background:") > -1 && attrTest.indexOf("background: transparent") == -1 && attrTest.indexOf("background:  transparent") == -1) || (attrTest.indexOf("background-color:") > -1 && attrTest.indexOf("background-color: transparent") == -1 && attrTest.indexOf("background-color:  transparent") == -1)))
        var isCity = (htmlTestIs || attrTestIs || (typeof attrTestBg !== 'undefined')) && ((curTest.find('b').length > 0) || (curTest.find('strong').length > 0)) && !$(this).is("div");
        return isCity;
      }

      function formCurCity(curCity) {
        var cityName = curCity.text();
        //var cityName = curCity.find('b').html();
        var cityColor = curCity.html().split(' color:');
        if (cityColor.length == 1) cityColor = "#141414";
        else {
          cityColor = cityColor[1].split(';')[0];
          cityColor = cityColor.split('"')[0];
        }
        var cityBGColor = curCity.html().split('background:');
        if (cityBGColor.length == 1) cityBGColor = curCity.html().split('background-color:');
        if (cityBGColor.length == 1) cityBGColor = curCity.html().split('bgcolor="');
        //cityBGColor= cityBGColor[cityBGColor.length-1].split(';')[0];
        if (cityBGColor.length == 1) curCity.html('<p class="western" style="padding: 5px;" align="center"><span style="font-family: Arial, serif; font-size: 14pt;"><b>' + cityName + '</b></span></p>');
        else {
          cityBGColor = cityBGColor[1].split(';')[0];
          cityBGColor = cityBGColor.split('"')[0];
          /*curCity.html('<p class="western" style="margin-bottom: 0.28cm; direction: ltr; line-height: 15.84000015258789px; background: ' +  cityBGColor + '; font-family: Calibri, serif; font-size: 11pt;" align="center"><span style="font-family: Arial, serif;"><span style="font-size: 14pt;"><b>' + cityName + '</b></span></span></p>');*/
          curCity.html('<p class="western" style="padding: 5px; background: ' + cityBGColor + '; color: ' + cityColor + ';" align="center"><span style="font-family: Arial, serif; font-size: 14pt;"><b>' + cityName + '</b></span></p>');
        }
      }
    };

    function changeMarker(criteria, markerIN, markerOUT, _this) {
      _this.find('.' + markerIN).each(function() {
        var popupHead = $(this).children(':first-child').html().toUpperCase();
        if (popupHead.indexOf(criteria.toUpperCase()) > -1) {
          $(this).removeClass(markerIN);
          $(this).addClass(markerOUT);
        }
      });
    }

    function fillPictures() {
      $('.corpsLettre img').each(function() {
        console.log('.corpsLettre img : ' + $(this).attr('src'));
      });
      var pictures = $('.corpsLettrePictures img')
      if (pictures.length > 0) {
        var hrefImg;
        pictures.each(function() {
          var textPicture = $(this).prev().text().split(" ");
          if (textPicture == "") textPicture = $(this).parent().prev().text().split(" ");
          textPicture = textPicture[textPicture.length - 1];
          hrefImg = $(this).attr('src');
          console.log('textPicture : ' + textPicture + 'hrefImg : ' + hrefImg);
          $('.corpsLettre img').each(function() {
            if (~$(this).attr('src').indexOf(textPicture)) {
              console.log('.corpsLettre img : ' + $(this).attr('src') + ' trouvée...');
              $(this).attr('src', hrefImg);
            };
          });
        });
        /*var lastIMG = $('.corpsLettre img').last();
        lastIMG.after('<img src="' + hrefImg + '" style="width: 640px; max-width: 90%;" />');
        lastIMG.remove();*/
        $('.corpsLettrePictures').css('display', 'none');
        //$('.corpsLettrePictures').classList.add("no-pdf");
      }
    }

  }

  $.fn.CNLetter = function(options) {

    var iconMarkers = iconMarkersBuilder(options);

    if (typeof options === 'undefined') $(this).CNLetterParser();
    else $(this).CNLetterParser(iconMarkers);

    //$(document).ready(function() {
    if ($("#idInfosComités").length) {
      //var mapTitle = '<p align="center"><b><span style="font-size: 22pt; line-height: 30.799999237060547px; font-family: Arial, sans-serif; color: #0070c0;"><br/>L’écho des comités <br/>et autres informations locales</span></b></p>'
      var mapTitle = ''
      if (typeof InfosComitésCom !== 'undefined') mapTitle += InfosComitésCom
      const idInfosComitésTEST = $('#idInfosComités')
      $('#idInfosComités').InfosComités({
        iconMarkers: iconMarkers,
        //iconMarkers: [{class: "infoComité", title: 'Échos'}],
        mapTitle: mapTitle,
        //divBannerCoordHTML: '<img border="0" data-original-height="200" data-original-width="600" src="https://1.bp.blogspot.com/-pXVkNpYJIk8/XZCohoeh7eI/AAAAAAAAkBQ/v2KhWtV8COg6VS95lEZOfl0TkbSVuvXSgCLcBGAsYHQ/s320/L%2527e%25CC%2581cho%2Bdes%2Bcomite%25CC%2581s.png"/>'
      });
      //$('.corpsLettre > .infosComités').css('display', 'none');
      $('.sumComité').css('display', 'none');
      //$('.sumComité').classList.add("no-pdf");
   }
    //});
    const corpsDon = '1000px'
    
    //$('.corpsLettre').css('margin-left','auto');
    //$('.corpsLettre').css('margin-right','auto');
    //$('.corpsLettre').css('max-width','100%');
    
    $('.Edito').css('margin-left','auto');
    $('.Edito').css('margin-right','auto');
    $('.Edito').css('padding-left','0');
    $('.Edito').css('max-width',corpsDon);
    
    $('.coordCN').css('margin-left','auto');
    $('.coordCN').css('margin-right','auto');
    $('.coordCN').css('padding-left','0');
    $('.coordCN').css('max-width',corpsDon);
    
    $('.infosComités').css('margin-left','auto');
    $('.infosComités').css('margin-right','auto');
    $('.infosComités').css('padding-left','0');
    $('.infosComités').css('max-width',corpsDon);


    $('#infoMap-wrapper').css('margin-left','auto');
    $('#infoMap-wrapper').css('margin-right','auto');
    $('#infoMap-wrapper').css('max-width','800px');

    function iconMarkersBuilder(iconMarkersOptions) {
      var iconMarkers = [{
        class: "marker-0",
        icon: simpleRedIcon,
        title: 'Coordination'
      }, {
        class: "marker-1",
        title: 'Échos'
      }, {
        class: "marker-2",
        icon: simpleGreenIcon,
        title: 'Autres Infos'
      }];
      if (typeof iconMarkersOptions !== 'undefined') {
        j = 0;
        for (i = 0; i < iconMarkersOptions.length; i++) {
          if (typeof iconMarkersOptions[i].class !== 'undefined') {
            /*switch (iconMarkersOptions[i].class) {
              case "marker-1":
                iconMarkers[1] = iconMarkersOptions[i];
                break;
              case "marker-2":
                iconMarkers[2] = iconMarkersOptions[i];
                break;
              default:
                iconMarkers[++j] = iconMarkersOptions[i];
            }*/
            iconMarkers[++j] = iconMarkersOptions[i];
          }
        }
      }
      return iconMarkers;
    };
  }
  var load = (function() {
    // Function which returns a function: https://davidwalsh.name/javascript-functions
    function _load(tag) {
      return function(url) {
        // This promise will be used by Promise.all to determine success or failure
        return new Promise(function(resolve, reject) {
          var element = document.createElement(tag);
          var parent = 'body';
          var attr = 'src';

          // Important success and error for the promise
          element.onload = function() {
            resolve(url);
          };
          element.onerror = function() {
            reject(url);
          };

          // Need to set different attributes depending on tag type
          switch (tag) {
            case 'script':
              element.async = true;
              break;
            case 'link':
              element.type = 'text/css';
              element.rel = 'stylesheet';
              attr = 'href';
              parent = 'head';
          }

          // Inject into document to kick off loading
          element[attr] = url;
          document[parent].appendChild(element);
        });
      };
    }

    return {
      css: _load('link'),
      js: _load('script'),
      img: _load('img')
    }
  })();
})(jQuery);