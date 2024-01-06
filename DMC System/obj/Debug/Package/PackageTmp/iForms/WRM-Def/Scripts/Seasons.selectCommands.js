
//SeasonQID
function selectSeasonsCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let season = jQuery('#SelectSeason').val();

    if (season !== 'Load') {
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
    argument.push('');//SeasonQID
    argument.push('');//YearQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Seasons.asmx/iWrm_Seasons_Sp_Qry";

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
                initSeasonsCommands(response.d);
                jQuery('#loadSeason').addClass('d-none'); 
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectSeason", "after");
            }
        });


}   

function initSeasonsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupseasonoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectSeason", "after");
        return;
    }
    
    let seasonoption = '<optgroup id="optgroupseasonoptions" label="Seasons List">\n';

    if (rows.iData.length === 0) {
        seasonoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let SeasonName = row["Name"];
        seasonoption += '<option value="' + iQID + '">' + SeasonName + '</option>\n';
    }
    seasonoption += '</optgroup>';
    jQuery('#SelectSeason').append(seasonoption);
}  



//YearQID
function selectYearsCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let year = jQuery('#SelectYear').val();

    if (year !== 'Load') {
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
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouse_Years.asmx/iWrm_Warehouse_Years_Sp_Qry";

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
                initYearsCommands(response.d);
                jQuery('#loadYear').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectYear", "after");
            }
        });


}

function initYearsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupyearoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectYear", "after");
        return;
    }

    let yearoption = '<optgroup id="optgroupyearoptions" label="Years List">\n';

    if (rows.iData.length === 0) {
        yearoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let YearName = row["Name"];
        yearoption += '<option value="' + iQID + '">' + YearName + '</option>\n';
    }
    yearoption += '</optgroup>';
    jQuery('#SelectYear').append(yearoption);
}

