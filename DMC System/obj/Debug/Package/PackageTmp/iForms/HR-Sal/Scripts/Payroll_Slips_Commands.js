//Year
function SelectYearCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Year = jQuery('#SelectYearQID').val();

    if (Year !== 'Load') {
        return;
    }
    jQuery('#loadYearQID').removeClass(["d-none"]);
    $('#Load').remove();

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
    var srv = "/iServices/Core/iHrP/Years.asmx/HrP_Years_Qry";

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
                initYearCommands(response.d);
                jQuery('#loadYearQID').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectEmployeeQID", "after");
            }
        });
}
function initYearCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectEmployeeQID", "after");
        return;
    }

    let optgroupYears = '';

    if (rows.iData.length === 0) {
        optgroupYears += '<option value=""> No Data To Provide</option>\n';
        optgroupYears += '</optgroup>';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let YearName = row["Name"];
        optgroupYears += '<option value="' + iQID + '">' + YearName + '</option>\n';
    }

    jQuery('#SelectYearQID').empty().append(optgroupYears);
}

//Year Period
function SelectPeriodCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Period = jQuery('#SelectPeriodQID').val();

    if (Period !== 'Load') {

        return;
    }
    jQuery('#loadPeriodQID').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    let YearQID = jQuery('#SelectYearQID').val();

    if (YearQID == '') {

        return;
    }


    argument.push(YearQID);//YearQID
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/iHrP/Year_Periods.asmx/HrP_Year_Periods_Qry";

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
                initYearPeriodCommands(response.d);
                jQuery('#loadPeriodQID').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectEmployeeQID", "after");
            }
        });
}
function initYearPeriodCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;
    $('#optgroupPeriodoptions').remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectEmployeeQID", "after");
        return;
    }

    let YearPeriodoption = '';

    if (rows.iData.length === 0) {
        YearPeriodoption += '<option value=""> No Data To Provide</option>\n';
        optgroupYears += '</optgroup>';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let PeriodName = row["Name"];
        YearPeriodoption += '<option value="' + iQID + '">' + PeriodName + '</option>\n';
    }
    jQuery('#SelectPeriodQID').empty().append(YearPeriodoption);
}

//Elements
function SelectElementsCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Period = jQuery('#SelectPeriodQID').val();

    jQuery('#loadElementsQID').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push('');//iQID
    argument.push('');//TypeQID
    argument.push('');//CurrencyQID
    argument.push('');//PayrollQID
    argument.push('');//Top
    let where ='Active = 1 and Payroll = 1' 
    argument.push(where);//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Elements.asmx/iHrS_Elements_Sp_Qry";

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
                initYearElementsCommands(response.d);
                jQuery('#loadElementsQID').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectEmployeeQID", "after");
            }
        });
}
function initYearElementsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectEmployeeQID", "after");
        return;
    }

    let Elementoption = '';

    if (rows.iData.length === 0) {
        Elementoption += '<option value=""> No Data To Provide</option>\n';
        Elementoption += '</optgroup>';
    }
    Elementoption += '<option value="">Select Elements</option>\n';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        let value = row["Value"];
        let Fixed = row["Fixed"];
        let Overwrite = row["Overwrite"];
       

        Elementoption += '<option value="' + iQID + ', ' + Name + ', ' + value + ' ,' + Fixed + ',' + Overwrite + '">' + Name + '</option>\n';
    }
    jQuery('#SelectElementsQID').empty().append(Elementoption);
}

//value 
function elementValue() {
    let ElementsVal = jQuery('#SelectElementsQID').val();


    let spliter = ElementsVal.split(',');
    let ElemnetQID = spliter[0];
    let ElemnetName = spliter[1];
    let Elemnetvalue = spliter[2];
    let ElemnetFixed = spliter[3];
    let ElemnetOverwrite = spliter[4];

    $('#inputhiddenElemnetQID').val(ElemnetQID);
    jQuery('#inputValue').val(Elemnetvalue);
    if (ElemnetOverwrite == false || ElemnetOverwrite == "False") {
        jQuery('#inputValue').attr("disabled",true);
    }
    else {
        jQuery('#inputValue').attr("disabled", false);
    }
    
}