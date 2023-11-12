//LocationQID
function selectLocationCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let location = jQuery('#SelectLocation').val();

    if (location !== 'Load') {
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
    argument.push('');//LocationQID
    argument.push('');//CountryQID
    argument.push('');//ZoneQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Locations.asmx/iHrE_Locations_Sp_Qry";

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
                initLocationCommands(response.d);
                $("#loadLocation").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectLocation", "after");
            }
        });


}

function initLocationCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectLocation", "after");
        return;
    }

    let locationoption = '<optgroup id="optgrouplocationoptions" label="Location List">\n';

    if (rows.iData.length === 0) {
        locationoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let LocationName = row["Name"];
        locationoption += '<option value="' + iQID + '">' + LocationName + '</option>\n';
    }
    locationoption += '</optgroup>';
    jQuery('#SelectLocation').append(locationoption);
}

function initLocationQID(argu) {
    jQuery('#labelLocationQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelLocationQID').text('Please Select LocationQID');
        $("#loadLocation").removeClass(["d-none"]);
    }
}

//CountryQID
function selectCountryCommands() {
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
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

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
                initCountryCommands(response.d);
                $("#loadCountry").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCountry", "after");
            }
        });


}

function initCountryCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCountry", "after");
        return;
    }

    jQuery('#optgroupcountryoptions').remove();
    let countryoption = '<optgroup id="optgroupcountryoptions" label="Zones List">\n';

    if (rows.iData.length === 0) {
        countryoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let CountrtName = row["Name"];
        countryoption += '<option value="' + iQID + '">' + CountrtName + '</option>\n';
    }
    countryoption += '</optgroup>';
    jQuery('#SelectCountry').append(countryoption);
}

function initCountryQID(argu) {
    jQuery('#labelCountryQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelCountryQID').text('Please Select CountryQID');
        $("#loadCountry").removeClass(["d-none"]);
    }
}

//ZoneQID
function selectZoneCommands() {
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
    argument.push('');//ZoneQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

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
                $("#loadZone").addClass(["d-none"]);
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


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectZone", "after");
        return;
    }

    jQuery('#optgroupZoneOptions').remove();
    let zoneoption = '<optgroup id="optgroupZoneOptions" label="Zones List">\n';

    if (rows.iData.length === 0) {
        zoneoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ZoneName = row["Name"];
        let Information = row["Information"];
        let SpatialAddress = row["SpatialAddress"];
        let ZoneQID = row["ZoneQID"];
        let iLevel = row["iLevel"];
        let iSub = row["iSub"];
        let iPath = row["iPath"];
        zoneoption += '<option value="' + iQID + '">' + ZoneName + '</option>\n';
    }
    zoneoption += '</optgroup>';
    jQuery('#SelectZone').append(zoneoption);
}

function initZoneQID(argu) {
    jQuery('#labelZoneQID').text(argu);
    if (argu === "Load") {
        jQuery('#labelZoneQID').text('Please Select ZoneQID');
        $("#loadZone").removeClass(["d-none"]);
    }
}