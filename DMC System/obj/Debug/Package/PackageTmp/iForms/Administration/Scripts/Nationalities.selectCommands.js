
//CountryQID
function selectNationalitiesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Nationality = jQuery('#SelectNationality').val();

    if (Nationality !== 'Load') {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Nationalities.asmx/iCnt_Nationalities_Sp_Qry";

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
                initNationalitiesCommands(response.d);
                $("#loadNationality").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectNationality", "after");
            }
        });


}

function initNationalitiesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectNationality", "after");
        return;
    }
    
    let Nationalityoption = '<optgroup id="optgroupNationalityoptions" label="Nationalities List">\n';

    if (rows.iData.length === 0) {
        Nationalityoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        Nationalityoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Nationalityoption += '</optgroup>';
    jQuery('#SelectNationality').append(Nationalityoption);
}

function initCountryQID(argu) {
    jQuery('#labelCountryQID').text(argu);
    if (argu !== "Load") getName(argu);
    if (argu === "Load") {
        jQuery('#labelCountryQID').text('Please Select CountryQID');
        $("#loadNationality").removeClass(["d-none"]);
    }
}

function getName(iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push(iQID);//iQID
    argument.push('');//CountryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Nationalities.asmx/iCnt_Nationalities_Sp_Qry";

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
                initName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectNationality", "after");
            }
        });


}

function initName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divNationalities", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var CountryQID = row["iQID"];
    var CountryQID_Name = row["Name"];

    $('#inputhiddenName').val(CountryQID_Name);
}
