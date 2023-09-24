
//CountryQID
function selectCountriesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let country = jQuery('#SelectCountry').val();

    if (country !== 'Load') {
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID   
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Countries.asmx/iBas_Countries_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initCountriesCommands(response.d);
                jQuery('#loadCountry').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCountry", "after");
            }
        });


}

function initCountriesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupcountryoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCountry", "after");
        return;
    }

    let countryoption = '<optgroup id="optgroupcountryoptions" label="Countries List">\n';

    if (rows.iData.length === 0) {
        countryoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let CountryName = row["Name"];
        countryoption += '<option value="' + iQID + '">' + CountryName + '</option>\n';
    }
    countryoption += '</optgroup>';
    jQuery('#SelectCountry').append(countryoption);
}

function getCountryQID(argu) {
    jQuery('#labelCountryQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelCountryQID').text('Please Select CountryQID');
        jQuery('#loadCountry').removeClass('d-none');
    }
}




//ZoneQID
function selectZonesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let zone = jQuery('#SelectZone').val();

    if (zone !== 'Load') {
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID 
    argument.push('');//CountryQID 
    argument.push('');//ZoneQID 
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Zones.asmx/iBas_Zones_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initZonesCommands(response.d);
                jQuery('#loadZone').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectZone", "after");
            }
        });


}

function initZonesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupzoneoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectZone", "after");
        return;
    }
   
    let zoneoption = '<optgroup id="optgroupzoneoptions" label="Zones List">\n';

    if (rows.iData.length === 0) {
        zoneoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        zoneoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    zoneoption += '</optgroup>';
    jQuery('#SelectZone').append(zoneoption);
}

function getZoneQID(argu) {
    jQuery('#labelZoneQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelZoneQID').text('Please Select ZoneQID');
        jQuery('#loadZone').removeClass('d-none');
    }
}







