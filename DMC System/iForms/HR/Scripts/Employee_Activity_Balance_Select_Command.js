//Employee
function SelectEmployeeQIDCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Employee = jQuery('#SelectEmployeeQID').val();

    if (Employee !== 'Load') {
        return;
    }

    var cred;
    jQuery('#loadEmployeeQID').removeClass(["d-none"]);
    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//ContactQID
    argument.push('');//JobQID
    argument.push('');//LocationQID
    argument.push('');//DepartmentQID
    argument.push('');//CurrencyQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DivisionQID
    argument.push('');//SectorQID
    argument.push('');//SectionQID
    argument.push('');//GroupQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Employees.asmx/iHrE_Employees_Sp_Qry";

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
                initEmployeeCommands(response.d);
                jQuery('#loadEmployeeQID').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectEmployeeQID", "after");
            }
        });


}
function initEmployeeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectEmployeeQID", "after");
        return;
    }

    let Employeeoption = '';

    if (rows.iData.length === 0) {
        Employeeoption += '<option value=""> No Data To Provide</option>\n';
        optgroupYears += '</optgroup>';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let EmployeeName = row["ContactQID_Name"];
        Employeeoption += '<option value="' + iQID + '">' + EmployeeName + '</option>\n';
    }
    jQuery('#SelectEmployeeQID').empty().append(Employeeoption);
}

//Year
function SelectYearCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);
    jQuery('#loadYearQID').removeClass(["d-none"]);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [iUID] ASC');//Order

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
                AlertDissmissalText(err, "Danger", "#SelectYearQID", "after");
            }
        });
}
function initYearCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectYearQID", "after");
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
    jQuery('#SelectYearQID').append(optgroupYears);
}

//Year Period
function SelectYearPeriodCommands() {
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
    let YearQID = jQuery('#SelectYearQID').val();

    if (YearQID === '') {
        return;
    }
    jQuery('#loadPeriodQID').removeClass(["d-none"]);
    jQuery('#SelectPeriodQID').empty();
    argument.push(YearQID);//YearQID
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [iUID] ASC');//Order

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
                AlertDissmissalText(err, "Danger", "#SelectPeriodQID", "after");
            }
        });
}
function initYearPeriodCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;
    $('#optgroupPeriodoptions').remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectPeriodQID", "after");
        return;
    }

    let YearPeriodoption = '';

    if (rows.iData.length === 0) {
        YearPeriodoption += '<option value=""> No Data To Provide</option>\n';
        optgroupYears += '</optgroup>';
    }

    YearPeriodoption += '<option value="">Select Period</option>\n';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let PeriodName = row["Name"];
        YearPeriodoption += '<option value="' + iQID + '">' + PeriodName + '</option>\n';
    }
    jQuery('#SelectPeriodQID').empty().append(YearPeriodoption);
}

//Activty
function SelectActivtyCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Activity = jQuery('#SelectActivityQID').val();
    
    if (Activity !== 'Load') {
        return;
    }
    jQuery('#loadActivityQID').removeClass(["d-none"]);
    $('#LoadActivity').remove();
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
    argument.push('');//ElementQID
    argument.push('');//ShiftQID
    argument.push('');//Top
    argument.push(' [Balance] = 1');//Where
    argument.push('');//Keyword
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Activities.asmx/HR_Att_Activities_Qry";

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
                initActivtyCommands(response.d);
                jQuery('#loadActivityQID').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectActivityQID", "after");
            }
        });
}
function initActivtyCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectActivityQID", "after");
        return;
    }
    let optgroupYears = ''; 
    let Avtivityoption = '';
    let inputDatepart = '';

    if (rows.iData.length === 0) {
        Avtivityoption += '<option value=""> No Data To Provide</option>\n';
        optgroupYears += '</optgroup>';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let PeriodName = row["Name"];
        let Datepart = row["Datepart"];

        Avtivityoption += '<option value="' + iQID + '">' + PeriodName + '</option>\n';
        
    }
    jQuery('#SelectActivityQID').empty().append(Avtivityoption);
}


//Activty filter
function FilterActivity() {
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
    argument.push('');//iQID
    argument.push('');//TypeQID
    argument.push('');//ElementQID
    argument.push('');//ShiftQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Activities.asmx/HR_Att_Activities_Qry";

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
                initActivtyFilter(response.d);
                jQuery('#loadActivityQID').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterActivityQID", "before");
            }
        });
}
function initActivtyFilter(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterActivityQID", "before");
        return;
    }

    let Actfilter = '<optgroup id="optgroupempfilter" label="Activity List">\n';


    if (rows.iData.length === 0) {
        Actfilter += '<option value=""> No Data To Provide</option>\n';

    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Datepart = row["Datepart"];
        Actfilter += '<option value="' + iQID + '">' + '(' + iUID + ') -' + Name + '</option>\n';
    }
    Actfilter += '</optgroup>';
    jQuery('#FilterActivityQID').append(Actfilter);
}
