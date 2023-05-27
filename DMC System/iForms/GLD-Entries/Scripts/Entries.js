jQuery(window).ready(
    function () {
        $('#tableEntries').DataTable();
        InitEntries();
    }
);

function InitEntries() {

    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#divEntries");
    $.ajax(
        {
            type: "POST",
            url: url,
            //data: data,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                jQuery('#inputhiddenCredential').val(response.d);
                initCurrentChart();
                initChartCommands();
                //Entries_Detail_Qry();
                //Entries_Qry_form();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

$("#selectAnalyticals").change(function () {
    let AnalyticalQID = $('#selectAnalyticals  option:selected').val();//AnalyticalQID
    if (AnalyticalQID === null || AnalyticalQID === 'undefined' || AnalyticalQID === "Select")
        $('#selectAnalyticalUnits').prop('disabled', true);
    else
        $('#selectAnalyticalUnits').prop('disabled', false);
    Analytical_Units_Qry(AnalyticalQID, '');
});
$("#selectAnalyticalsFilter").change(function () {
    let AnalyticalQID = $('#selectAnalyticalsFilter  option:selected').val();//AnalyticalQID
    if (AnalyticalQID === null || AnalyticalQID === 'undefined' || AnalyticalQID === "Select")
        $('#selectAnalyticalsUnitFilter').prop('disabled', true);
    else
        $('#selectAnalyticalsUnitFilter').prop('disabled', false);
    Analytical_Units_Qry(AnalyticalQID, 'ready');
});

function initCurrentChart() {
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
    argument.push(''); //iQID
    argument.push(''); //CurrencyQID
    argument.push('Top 1');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [iUID] ASC');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Charts.asmx/iGld_Charts_Sp_Qry";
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
                getChart(response.d);
                Accountants_Check_Qry();
                $("#loadCharts").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEntries", "before");
            }
        });
}
function getChart(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }


    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ChartName = row["Name"];

        jQuery('#aChartsModal').text(ChartName);
        $('#inputhiddenChartQID').val(iQID);
    }
}

//filters
function filterAccountsCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadAccountFilter").removeClass(["d-none"]);

    let accountFilter = jQuery('#FilterByAccount').val();

    if (accountFilter !== 'Load') {
        return;
    }

    $("#optionLoadAccountFilter").remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID); //ChartQID
    argument.push(''); //iQID
    argument.push(''); //ParentAccountQID
    argument.push(''); //AccountantQID
    argument.push(''); //CurrencyQID
    argument.push(''); //AnalyticalQID
    argument.push(''); //AUnitQID
    argument.push(''); //BankAccountQID
    argument.push(''); //ClassQID
    argument.push(''); //CategoryQID
    argument.push('');//ClosingAccountQID
    argument.push('');//Top
    argument.push('iSub = 0'); //Where
    argument.push(''); //Keyword
    argument.push('ORDER BY iUID');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry";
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
                initAccountFilter(response.d);
                Entries_Qry();
                $("#loadAccountFilter").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#FilterByAccount", "before");
            }
        });
}
function initAccountFilter(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupaccountfilter').remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByAccount", "before");
        return;
    }

    let accountfilter = '<optgroup id="optgroupaccountfilter" label="Account List">\n';

    if (rows.iData.length === 0) {
        accountfilter += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let AccountName = row["Name"];
        accountfilter += '<option value="' + iQID + '">' + iUID + " - " + AccountName + '</option>\n';
    }
    accountfilter += '</optgroup>';
    jQuery('#FilterByAccount').append(accountfilter);
}

//Chart
function initChartCommands() {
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
    argument.push(''); //iQID
    argument.push(''); //CurrencyQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Charts.asmx/iGld_Charts_Sp_Qry";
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
                initCharts(response.d);
                $("#loadCharts").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEntries", "before");
            }
        });
}
function initCharts(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }


    let chartData = '';

    if (rows.iData.length === 0) {
        chartData += '<p> No Data To Provide</p>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ChartName = row["Name"];
        let chartLbl = "jQuery('#aChartsModal').text('" + ChartName + "');";
        chartData += '<div class="col-md-6 p-2">\n';
        chartData += '<button type="button" name="' + iQID + '" class="btn waves-effect waves-light btn-block btn-outline-dark" data-dismiss="modal" aria-hidden="true" onclick="' + chartLbl + 'Entries_QryChartQID(this.name);">' + ChartName + '</button>\n';
        chartData += '</div>\n';
    }
    jQuery('#chartOptions').append(chartData);
}
function Entries_QryChartQID(ChartQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];


    argument.push(ChartQID);//ChartQID
    argument.push('');//iQID
    argument.push('');//YearQID
    argument.push('');//PeriodQID

    let AccountantQID = jQuery('#selectAccountantsoption').val();
    if (AccountantQID === null || AccountantQID === 'undefined' || AccountantQID === 'Select')
        AccountantQID = '';
    else AccountantQID = jQuery('#selectAccountantsoption').val();
    argument.push(AccountantQID);//AccountantQID

    argument.push('');//ByAccountantQID

    argument.push('');//CurrencyQID
    let AccountQID = jQuery('#FilterByAccount').val();
    if (AccountQID === 'Load')
        AccountQID = '';
    argument.push(AccountQID);//AccountQID

    let AnalyticalsQID = jQuery('#selectAnalyticalsFilter').val();
    if (AnalyticalsQID === null || AnalyticalsQID === 'undefined' || AnalyticalsQID === 'Select')
        AnalyticalsQID = '';
    else
        AnalyticalsQID = jQuery('#selectAnalyticalsFilter').val();
    argument.push(AnalyticalsQID);//AnalyticalsQID

    let AnalyticalsUnitQID = $('#selectAnalyticalsUnitFilter').val();
    if (AnalyticalsUnitQID === null || AnalyticalsUnitQID === 'undefined' || AnalyticalsUnitQID === 'Select')
        AnalyticalsUnitQID = '';
    else
        AnalyticalsUnitQID = $('#selectAnalyticalsUnitFilter').val();
    argument.push(AnalyticalsUnitQID);
    argument.push('');//ClassQID
    argument.push('');//CategoryQID

    let Top = 'Top ' + $('#inputTop').val();//Top
    argument.push(Top);

    let DatefromSplit = $('#inputDatefromfilter').val().split('/');//Where
    let currentDatefrom = DatefromSplit[2] + '/' + DatefromSplit[0] + '/' + DatefromSplit[1];

    let DatetoSplit = $('#inputDateTofilter').val().split('/');//Where
    let currentDateTo = DatetoSplit[2] + '/' + DatetoSplit[0] + '/' + DatetoSplit[1];
    let selectConfirmed = $('#selectConfirmed  option:selected').val();


    let where = '';

    if (selectConfirmed !== null || selectConfirmed !== 'undefined') {
        if (selectConfirmed === 'Confirm')
            where = 'IsConfirmed = 1';
        else if (selectConfirmed === 'Unconfirm')
            where = 'IsConfirmed = 0';
    }
    let Order = '';
    let selectsorting = $('#selectsorting  option:selected').val();
    if (selectsorting !== null || selectsorting !== 'undefined') {
        if (selectsorting === 'IUIDDESC')
            Order = 'Order by IUID DESC ';
        else if (selectsorting === 'IUIDASC')
            Order = 'Order by IUID ASC';
        else if (selectsorting === 'DateDESC')
            Order = 'Order by IUID Date DESC';
        else if (selectsorting === 'DateASC')
            Order = 'Order by IUID Date ASC';
    };

    if (currentDatefrom !== null && currentDatefrom !== 'undefined' && currentDatefrom !== '' && currentDatefrom !== "undefined//undefined") {
        if (where !== '')
            where += ' AND Date >= \'' + currentDatefrom + '\'';
        else
            where = 'Date >= \'' + currentDatefrom + '\'';
    }

    if (currentDateTo !== null && currentDateTo !== 'undefined' && currentDateTo !== '' && currentDateTo !== "undefined//undefined") {
        if (where !== '')
            where += ' AND Date <= \'' + currentDateTo + '\'';
        else
            where = 'Date <= \'' + currentDateTo + '\'';
    }



    if (where !== '')
        argument.push(where);
    else
        argument.push('');//Where

    let Keyword = '%' + jQuery('#inputKeyword').val() + '%';//Keyword
    if (Keyword === null || Keyword === "undefined")
        argument.push('');
    else
        argument.push(Keyword);

    if (Order !== '')
        argument.push(Order);
    else
        argument.push('');//Order
    // argument.push('');//Order

    argument.push('CAST(GETDATE() as date) between [FromDate] and [ToDate]');//argumentyear
    argument.push('CAST(GETDATE() as date) between[FromDate] and[ToDate]');//argumentperiods

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    let includeClosedTransactions = '';
    if ($("#checkboxClosedTransactions").is(':checked'))
        includeClosedTransactions = true;
    else
        includeClosedTransactions = false;


    var srv = "";
    if (!includeClosedTransactions) {
        srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Qry";
    }
    else {
        srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_closed_Qry";
    }


    ShowProgressSmall("#divtableEntries");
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
                ShowEntries(response.d);
                $('#inputhiddenChartQID').val(ChartQID);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

//Save
function Entries_Save() {
    let checkIQID = $('#labelQID').text();
    if (checkIQID === null || checkIQID === undefined || checkIQID === "") { Entries_Insert(); }
    else { Entries_Update(); }
}
function Entries_Detail_Save() {
    let IQID = $('#labelQID').text();//AccountQID
    if (IQID === null || IQID === 'undefined' || IQID === "") {
        AlertDissmissalText("pleass Insert Entries first.", "Warning", "#savedetail", "before");
        $('#selectAccountDebit').focusin();
        return;
    }

    let ValueGG = $('#inputEntriesDetailValue').val();
    if (ValueGG === '0' || ValueGG === 0) {
        AlertDissmissalText("can not insert value = 0.", "Warning", "#inputEntriesDetailValue", "before");
        $('#inputEntriesDetailValue').focus();
        return;
    }

    let AccountDebitQID = $('#selectAccountDebit').val();//AccountQID
    if (AccountDebitQID !== null || AccountDebitQID !== "Select") {
        Entries_Detail_Debit_Qry();
    }

    let AccountCreditQID = $('#selectAccountCredit').val();//AccountQID
    if (AccountCreditQID !== null || AccountCreditQID !== "Select") {
        Entries_Detail_Credit_Qry();
    }


}
function Entries_Analytical_Save() {

    let IQID = $('#labelQID').text()//AccountQID
    if (IQID === null || IQID === 'undefined' || IQID === "") {
        //alert('pleass Insert Entries first :D');
        AlertDissmissalText("pleass Insert Entries first.", "Warning", "#saveEntryAnalytical", "before");
        //$('#selectAccountDebit').focusin();
        return;
    }

    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);
    var argument = [];

    let ChartQID = $('#labelChart').text();
    argument.push(ChartQID);////ChartQID

    let EntryQID = $('#labelQID').text();
    argument.push(EntryQID);////EntryQID

    let AnalyticalQID = $('#selectAnalyticals  option:selected').val();//AnalyticalQID
    if (AnalyticalQID === null || AnalyticalQID === 'undefined' || AnalyticalQID === 'Select')
        argument.push('');
    else
        argument.push(AnalyticalQID);// AnalyticalQID


    let AUnitQID = $('#selectAnalyticalUnits  option:selected').val();//AUnitQID
    if (AUnitQID === null || AUnitQID === 'undefined' || AUnitQID === 'Select')
        argument.push('');
    else
        argument.push(AUnitQID);
    argument.push('');//AccountantQID
    argument.push('');//iEntry
    argument.push('');//iEntryTime
    argument.push('');//iEntrySystem
    argument.push('');//iEntryDevice

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Analytical.asmx/iGld_Entry_Analytical_Ins";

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
                //ShowEntriesDetail(response.d);
                ShowEntriesAnalytical(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

//Inset / Update
function Entries_Insert() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);////ChartQID
    argument.push('');////iQID
    argument.push('');////iUID
    argument.push('');////YearQID
    argument.push('');////PeriodQID

    let Date = $('#inputDate').val();//Date
    if (Date === null || Date === "undefined")
        argument.push('');
    else
        argument.push(Date);

    let Description = $('#textareaDescription').val();//Description
    if (Description === null || Description === "undefined")
        argument.push('');
    else
        argument.push(Description);


    let SystemDescription = $('#textareaDescription').val();//Date
    if (SystemDescription === null || SystemDescription === "undefined")
        argument.push('');
    else
        argument.push(SystemDescription);

    var AccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(AccountantQID);////AccountantQID

    argument.push('');////ByAccountantQID
    argument.push('');////IsConfirmed
    argument.push('');////CurrencyQID

    let AccountQID = $('#selectAccount  option:selected').val();//AccountQID
    if (AccountQID === null || AccountQID === 'undefined' || AccountQID === 'Select')
        argument.push('');
    else
        argument.push(AccountQID);



    let AnalyticalQID = $('#selectAnalyticals  option:selected').val();//AnalyticalQID
    if (AnalyticalQID === null || AnalyticalQID === 'undefined' || AnalyticalQID === 'Select')
        argument.push('');
    else
        argument.push(AnalyticalQID);


    let AUnitQID = $('#selectAnalyticalUnits  option:selected').val();//AUnitQID
    if (AUnitQID === null || AUnitQID === 'undefined' || AUnitQID === 'Select')
        argument.push('');
    else
        argument.push(AUnitQID);

    argument.push('');////BankAccountQID
    argument.push('');////ClassQID
    argument.push('');////CategoryQID
    argument.push('');////TotalDebit
    argument.push('');////TotalCredit
    argument.push('');////ValueDiff
    argument.push('');////IsClosed

    let ReferenceModule = $('#inputReferenceModule').val();//ReferenceModule
    if (ReferenceModule === null || ReferenceModule === "undefined")
        argument.push('');
    else
        argument.push(ReferenceModule);////ReferenceModule

    let ReferenceID = $('#inputReferenceID').val();//ReferenceID
    if (ReferenceID === null || ReferenceID === "undefined")
        argument.push('');
    else
        argument.push(ReferenceID);////ReferenceID

    let ReferenceDate = $('#inputReferenceDate').val();//Date
    if (ReferenceDate === null || ReferenceDate === "undefined")
        argument.push('');
    else
        argument.push(ReferenceDate);////ReferenceDate

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Ins";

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
                Showinsertingrid(response.d);
                GetEntriesform(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });
}
function Entries_Detail_Insert() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];

    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);////ChartQID 0
    argument.push('');////iQID 1
    argument.push('');////iUID 2
    argument.push('');////YearQID 3
    argument.push('');////PeriodQID 4

    let Date = $('#inputDate').val();//Date
    if (Date === null || Date === "undefined")
        argument.push('');
    else
        argument.push(Date); //5

    let Description = $('#textareaDescription').val();//Description
    if (Description === null || Description === "undefined")
        argument.push('');
    else
        argument.push(Description); //6


    let SystemDescription = $('#textareaDescription').val();//Date
    if (SystemDescription === null || SystemDescription === "undefined")
        argument.push('');
    else
        argument.push(SystemDescription); //7

    var AccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(AccountantQID);////AccountantQID 8
    //var ByAccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push('');////ByAccountantQID 9
    argument.push('');////IsConfirmed 10
    argument.push('');////CurrencyQID 11

    let AccountQID = $('#selectAccount  option:selected').val();//AccountQID
    if (AccountQID === null || AccountQID === "undefined")
        argument.push('');
    else
        argument.push(AccountQID); //12

    //argument.push('');////AccountQID


    let AnalyticalQID = $('#selectAnalyticals  option:selected').val();//AnalyticalQID
    if (AnalyticalQID === null || AnalyticalQID === "undefined")
        argument.push('');
    else
        argument.push(AnalyticalQID); //13

    //argument.push('');////AnalyticalQID


    let AUnitQID = $('#selectAnalyticalUnits  option:selected').val();//AUnitQID
    if (AUnitQID === null || AUnitQID === "undefined")
        argument.push('');
    else
        argument.push(AUnitQID); //14

    //argument.push('');////AUnitQID
    argument.push('');////BankAccountQID 15
    argument.push('');////ClassQID  16
    argument.push('');////CategoryQID  17
    argument.push('');////TotalDebit 18
    argument.push('');////TotalCredit 19
    argument.push('');////ValueDiff 20
    argument.push('');////IsClosed 21
    argument.push('');////ReferenceModule 22
    argument.push('');////ReferenceID 23
    argument.push('');////ReferenceDate 24

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Ins";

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
                Showinsertingrid(response.d);
                GetEntriesform(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });
}
function Entries_Update() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];
    let ChartQID = $('#labelChart').text();
    argument.push(ChartQID);////ChartQID
    argument.push(ChartQID);////ChartQIDOld
    let iQID = $('#labelQID').text();
    argument.push(iQID);////iQID
    argument.push(iQID);////iQIDOld
    let iUID = $('#labelIUID').text();
    argument.push(iUID);////iUID
    let YearQID = $('#labelYearQID').text();
    argument.push(YearQID);////YearQID
    let PeriodQID = $('#labelBeriods').text();
    argument.push(PeriodQID);////PeriodQID

    let Date = $('#inputDate').val();//Date
    if (Date === null || Date === "undefined")
        argument.push('');
    else
        argument.push(Date);

    let Description = $('#textareaDescription').val();//Description
    if (Description === null || Description === "undefined")
        argument.push('');
    else
        argument.push(Description);


    let SystemDescription = $('#textareaDescription').val();//SystemDescription
    if (SystemDescription === null || Description === "undefined")
        argument.push('');
    else
        argument.push(SystemDescription);

    let AccountantQID = $('#labelAccountant').text();
    argument.push(AccountantQID);////AccountantQID


    let ByAccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(ByAccountantQID);////ByAccountantQID

    let IsConfirmed = $('#labelisConfirm').text();
    argument.push(IsConfirmed);////IsConfirmed

    argument.push('');////CurrencyQID

    let AccountQID = $('#labelAccount').text();
    argument.push(AccountQID);////AccountQID

    let AnalyticalQID = $('#labelAnalytical').text();
    argument.push(AnalyticalQID);////AnalyticalQID

    let AUnitQID = $('#labelAUnit').text();
    argument.push(AUnitQID);////AUnitQID

    argument.push('');////BankAccountQID
    argument.push('');////ClassQID
    argument.push('');////CategoryQID
    argument.push('');////TotalDebit
    argument.push('');////TotalCredit
    argument.push('');////ValueDiff

    let IsClosed = $('#labelisClosed').text();
    argument.push(IsClosed);////IsClosed

    let ReferenceModule = $('#inputReferenceModule').val();//ReferenceModule
    if (ReferenceModule === null || ReferenceModule === "undefined")
        argument.push('');
    else
        argument.push(ReferenceModule);////ReferenceModule

    let ReferenceID = $('#inputReferenceID').val();//ReferenceID
    if (ReferenceID === null || ReferenceID === "undefined")
        argument.push('');
    else
        argument.push(ReferenceID);////ReferenceID

    let ReferenceDate = $('#inputReferenceDate').val();//Date
    if (ReferenceDate === null || ReferenceDate === "undefined")
        argument.push('');
    else
        argument.push(ReferenceDate);////ReferenceDate

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Upd";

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
                jQuery('#trEntry_' + iQID).remove();
                ShowUbdateingrid(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });
}

function Showinsertingrid(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    var NumberOfTable = rows.NoOfRecord;
    var NumberOfsearch = rows.ResultNoOfRecord;
    var NumberOfGrid = rows.NoOfRecordGrid;
    var AccountName = rows.iAccountName;
    var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var ChartQID = row["ChartQID"];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Date = row["Date"];
        var Description = row["Description"];
        var TotalDebit = row["TotalDebit"];
        var TotalCredit = row["TotalCredit"];
        var ValueDiff = row["ValueDiff"];
        var ReferenceID = row["ReferenceID"];
        var IsConfirmedD = row["IsConfirmed"];
        var PeriodQID_Name = row["PeriodQID_Name"]
        htmlrow += '<tr style="color:MediumSeaGreen" id="trEntry_' + iQID + '">';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' +
            `<div class="row">
                       <div class="col-12">
                           <span>${iUID}</span>
                       </div>
                        <div class="col-12">
                             <span>${Date}</span>
                        </div>
                    </div>` +
            '</td>';
        htmlrow += '<td>' + PeriodQID_Name + '</td>';
        //htmlrow += '<td>' + Date + '</td>';
        htmlrow += '<td>' + TotalDebit + '/' + TotalCredit + '</td>';
        htmlrow += '<td>' + ValueDiff + '</td>';
        htmlrow += '<td>' + Description + '</td>';
        htmlrow += '<td>' + ReferenceID + '</td>';

        if (IsConfirmedD !== "False" || IsConfirmedD !== false) {
            htmlrow += '<td>';
            htmlrow += '<button type="button" data-toggle="modal" data-target="#exampleModal" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ChartQID + ';' + iQID + '"onclick="Entries_Qry_form(' + "''" + ', this.name)" ><i class="ti-pencil-alt"></i></button>';
            htmlrow += '</td>';
        }
        else {
            htmlrow += '<td>';
            htmlrow += '<button type="button" data-toggle="modal" data-target="#exampleModal" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ChartQID + ';' + iQID + '"onclick="Entries_Qry_form(' + "''" + ', this.name)" ><i class="ti-pencil-alt"></i></button>';
            htmlrow += '<button type="button" name="' + ChartQID + ';' + iQID + '" onclick="DeletEntrie(this.name)" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" ><i class="ti-trash"></i></button>';
            htmlrow += '<button type="button" name="' + ChartQID + ';' + iQID + ';' + TotalDebit + ';' + TotalCredit + ';' + ValueDiff + '"  onclick="Entries_Confirm_Grid(this.name)" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name=" style="top:5px; border-radius:5px"><i class="fas fa-check"></i></button>';
            htmlrow += '</td>';

        }
        htmlrow += '</tr>';

    }
    jQuery('#tableEntries tbody').prepend(htmlrow);
    jQuery('#atotalnumberTable').html(NumberOfTable);
    jQuery('#atotalnumbersearch').html(NumberOfsearch);
    jQuery('#spantotalnumberGrid').html(NumberOfGrid);
    jQuery('#h4AccountName').html(AccountName);

}
function ShowUbdateingrid(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    let NumberOfTable = rows.NoOfRecord;
    let NumberOfsearch = rows.ResultNoOfRecord;
    let NumberOfGrid = rows.NoOfRecordGrid;
    let AccountName = rows.iAccountName;
    var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        let ChartQID = row["ChartQID"];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Date = row["Date"];
        let Description = row["Description"];
        let TotalDebit = row["TotalDebit"];
        let TotalCredit = row["TotalCredit"];
        let ValueDiff = row["ValueDiff"];
        let AccountantQID = row["AccountantQID"];
        let ByAccountantQID = row["ByAccountantQID"];
        let ReferenceID = row["ReferenceID"];
        let IsConfirmedD = row["IsConfirmed"];

        let checkAccountantQID = $('#inputhiddenAccountantsQID').val();
        var PeriodQID_Name = row["PeriodQID_Name"]
        htmlrow += '<tr style="color:#9933ff" id="trEntry_' + iQID + '">';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' +
            `<div class="row">
                       <div class="col-12">
                           <span>${iUID}</span>
                       </div>
                        <div class="col-12">
                             <span>${Date}</span>
                        </div>
                    </div>` +
            '</td>';
        htmlrow += '<td>' + PeriodQID_Name + '</td>';
        //htmlrow += '<td>' + Date + '</td>';
        htmlrow += '<td>' + TotalDebit + '/' + TotalCredit + '</td>';
        // htmlrow += '<td>' + TotalCredit + '</td>';
        htmlrow += '<td>' + ValueDiff + '</td>';
        htmlrow += '<td>' + Description + '</td>';
        htmlrow += '<td>' + ReferenceID + '</td>';


        if (IsConfirmedD === "False" || IsConfirmedD === false) {
            if (checkAccountantQID === ByAccountantQID || checkAccountantQID === AccountantQID) {
                htmlrow += '<td>';
                htmlrow += '<button type="button" data-toggle="modal" data-target="#exampleModal" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ChartQID + ';' + iQID + '"onclick="Entries_Qry_form(' + "''" + ', this.name)" ><i class="ti-pencil-alt"></i></button>';
                htmlrow += '<button type="button" name="' + ChartQID + ';' + iQID + '" onclick="Entries_Qry_form(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" data-whatever="@mdo" ><i class="ti-trash"></i></button>';
                htmlrow += '<button type="button" name="' + ChartQID + ';' + iQID + ';' + TotalDebit + ';' + TotalCredit + ';' + ValueDiff + '"  onclick="Entries_Confirm_Grid(this.name)" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name=" style="top:5px; border-radius:5px"><i class="fas fa-check"></i></button>';
                htmlrow += '<a href="/GLD-Entries/Entry_Print/' + ChartQID + '/' + iQID + '" target="_blank" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2"><i class="icon-printer"></i></a>';
                htmlrow += '</td>';
            }
            else {
                htmlrow += '<td>';
                htmlrow += '<button type="button" data-toggle="modal" data-target="#exampleModal" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ChartQID + ';' + iQID + '"onclick="Entries_Qry_form(' + "''" + ', this.name)" ><i class="ti-pencil-alt"></i></button>';
                htmlrow += '<a href="/GLD-Entries/Entry_Print/' + ChartQID + '/' + iQID + '" target="_blank" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2"><i class="icon-printer"></i></a>';
                htmlrow += '</td>';
            }
        }
        else {
            htmlrow += '<td>';
            htmlrow += '<button type="button" data-toggle="modal" data-target="#exampleModal" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ChartQID + ';' + iQID + '"onclick="Entries_Qry_form(' + "''" + ', this.name)" ><i class="ti-pencil-alt"></i></button>';
            htmlrow += '<a href="/GLD-Entries/Entry_Print/' + ChartQID + '/' + iQID + '" target="_blank" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" ><i class="icon-printer"></i></a>';
            htmlrow += '</td>';
        }

        htmlrow += '</tr>';
    }

    jQuery('#tableEntries tbody').prepend(htmlrow);
    jQuery('#atotalnumberTable').html(NumberOfTable);
    jQuery('#atotalnumbersearch').html(NumberOfsearch);
    jQuery('#spantotalnumberGrid').html(NumberOfGrid);
    jQuery('#h4AccountName').html(AccountName);

}
//Qry
function Entries_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID
    argument.push('');//iQID
    argument.push('');//YearQID
    argument.push('');//PeriodQID

    let AccountantQID = jQuery('#selectAccountantsoption').val();
    if (AccountantQID === null || AccountantQID === 'undefined' || AccountantQID === 'Select')
        AccountantQID = '';
    else AccountantQID = jQuery('#selectAccountantsoption').val();
    argument.push(AccountantQID);//AccountantQID

    argument.push('');//ByAccountantQID

    argument.push('');//CurrencyQID
    let AccountQID = jQuery('#FilterByAccount').val();
    if (AccountQID === 'Load')
        AccountQID = '';
    argument.push(AccountQID);//AccountQID

    let AnalyticalsQID = jQuery('#selectAnalyticalsFilter').val();
    if (AnalyticalsQID === null || AnalyticalsQID === 'undefined' || AnalyticalsQID === 'Select')
        AnalyticalsQID = '';
    else
        AnalyticalsQID = jQuery('#selectAnalyticalsFilter').val();
    argument.push(AnalyticalsQID);//AnalyticalsQID

    let AnalyticalsUnitQID = $('#selectAnalyticalsUnitFilter').val();
    if (AnalyticalsUnitQID === null || AnalyticalsUnitQID === 'undefined' || AnalyticalsUnitQID === 'Select')
        AnalyticalsUnitQID = '';
    else
        AnalyticalsUnitQID = $('#selectAnalyticalsUnitFilter').val();
    argument.push(AnalyticalsUnitQID);
    argument.push('');//ClassQID
    argument.push('');//CategoryQID

    let Top = 'Top ' + $('#inputTop').val();//Top
    argument.push(Top);

    let currentDatefrom = $('#inputDatefromfilter').val();//Where
    // let currentDatefrom = DatefromSplit[2] + '/' + DatefromSplit[0] + '/' + DatefromSplit[1];

    let currentDateTo = $('#inputDateTofilter').val();//Where
    //let currentDateTo = DatetoSplit[2] + '/' + DatetoSplit[0] + '/' + DatetoSplit[1];
    let selectConfirmed = $('#selectConfirmed  option:selected').val();
    let where = '';

    if (selectConfirmed !== null || selectConfirmed !== 'undefined') {
        if (selectConfirmed === 'Confirm')
            where = 'IsConfirmed = 1';
        else if (selectConfirmed === 'Unconfirm')
            where = 'IsConfirmed = 0';
    }

    let Order = '';
    let selectsorting = $('#selectsorting  option:selected').val();
    if (selectsorting !== null || selectsorting !== 'undefined') {
        if (selectsorting === 'IUIDDESC')
            Order = 'Order by IUID DESC ';
        else if (selectsorting === 'IUIDASC')
            Order = 'Order by IUID ASC';
        else if (selectsorting === 'DateDESC')
            Order = 'Order by  Date DESC';
        else if (selectsorting === 'DateASC')
            Order = 'Order by Date ASC';
    };


    if (currentDatefrom !== null && currentDatefrom !== 'undefined' && currentDatefrom !== '' && currentDatefrom !== "undefined//undefined") {
        if (where !== '')
            where += ' AND Date >= \'' + currentDatefrom + '\'';
        else
            where = 'Date >= \'' + currentDatefrom + '\'';
    }

    if (currentDateTo !== null && currentDateTo !== 'undefined' && currentDateTo !== '' && currentDateTo !== "undefined//undefined") {
        if (where !== '')
            where += ' AND Date <= \'' + currentDateTo + '\'';
        else
            where = 'Date <= \'' + currentDateTo + '\'';
    }



    if (where !== '')
        argument.push(where);
    else
        argument.push('');//Where

    let Keyword = '%' + jQuery('#inputKeyword').val() + '%';//Keyword
    if (Keyword === null || Keyword === "undefined")
        argument.push('');
    else
        argument.push(Keyword);

    if (Order !== '')
        argument.push(Order);
    else
        argument.push('');//Order
    //argument.push('');//Order

    argument.push('CAST(GETDATE() as date) between [FromDate] and [ToDate]');//argumentyear
    argument.push('CAST(GETDATE() as date) between[FromDate] and[ToDate]');//argumentperiods

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    let includeClosedTransactions = '';
    if ($("#checkboxClosedTransactions").is(':checked'))
        includeClosedTransactions = true;
    else
        includeClosedTransactions = false;


    var srv = "";
    if (!includeClosedTransactions) {
        srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Qry";
    }
    else {
        srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_closed_Qry";
    }


    // var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Qry";
    ShowProgressSmall("#divtableEntries");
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
                ShowFesicalYear(response.d);
                ShowFesicalPeriods(response.d);
                ShowEntries(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}
function Entries_Detail_Qry(ChartQID, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    //var argu = arg.split(';');
    //var ChartQID = argu[0];
    //var iQID = argu[1];

    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//EntryQID
    argument.push('');//DetailID
    argument.push('');//YearQID
    argument.push('');//PeriodQID

    argument.push('');//CurrencyQID
    argument.push('');//AccountantQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//SourceDetailID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY Impact DESC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    let includeClosedTransactions = '';
    if ($("#checkboxClosedTransactions").is(':checked'))
        includeClosedTransactions = true;
    else
        includeClosedTransactions = false;


    var srv = "";
    if (!includeClosedTransactions) {
        srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Qry";
    }
    else {
        srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Closed_Qry";
    }


    // var srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Qry";
    ShowProgressSmall("#divEntries_detail");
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

                ShowEntriesDetail(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}
function Entry_Analytical_Qry(arg) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argu = arg.split(';');
    var ChartQID = argu[0];
    var iQID = argu[1];

    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//EntryQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Analytical.asmx/iGld_Entry_Analytical_Qry";
    ShowProgressSmall("#divEntries_detail");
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

                ShowEntriesAnalytical(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}
function ShowEntriesAnalytical(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }


    var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        //var ChartQID = row["ChartQID"];
        //var iQID = row["iQID"];
        //var Date = row["Date"];
        var AnalyticalName = row["AnalyticalQID_Name"];
        var AUnitName = row["AUnitQID_Name"];

        htmlrow += '<tr>';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' + AnalyticalName + '</td>';
        htmlrow += '<td>' + AUnitName + '</td>';
        htmlrow += '</tr>';

    }

    jQuery('#tbodyEntriesAnalytical').html(htmlrow);

}
function Entries_Detail_Debit_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);
    var argument = [];

    let ChartQID = $('#labelChart').text();
    argument.push(ChartQID);////ChartQID 1

    let EntryQID = $('#labelQID').text();
    argument.push(EntryQID);////EntryQID 2

    argument.push('');//DetailID 3
    argument.push('');//YearQID 4
    argument.push('');//PeriodQID 5
    argument.push('1');//Sort 6

    var AccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(AccountantQID);//AccountantQID 7
    // argument.push('');//AccountantQID 
    argument.push('D');//Impact 8
    let AccountDebitQID = $('#selectAccountDebit').val();//AccountQID
    if (AccountDebitQID === null || AccountDebitQID === 'undefined' || AccountDebitQID === "Select")
        argument.push('');
    else
        argument.push(AccountDebitQID); //9

    let ValueGG = $('#inputEntriesDetailValue').val();
    argument.push(ValueGG);//Value //10

    argument.push('');//LocalValue 11
    argument.push('');//ImpactValue 12
    argument.push('');//ImpactLocalValue 13

    let CurrencyDebit = $('#selectCurrencyDebit  option:selected').val();//CurrencyQID
    if (CurrencyDebit === null || CurrencyDebit === 'undefined' || CurrencyDebit === "Select")
        argument.push('');
    else
        argument.push(CurrencyDebit); //14

    //argument.push('');//CurrencyQID
    argument.push('');//Exchange //15

    let ExchangeValue = $('#inputExchangeValueDebit').val();
    argument.push(ExchangeValue);//ExchangeValue 16

    let AnalyticalQID = $('#selectDebitAnalyticals  option:selected').val();
    if (AnalyticalQID === null || AnalyticalQID === 'undefined' || AnalyticalQID === "Select")
        argument.push('');
    else
        argument.push(AnalyticalQID);//AnalyticalQID 17

    let AUnitQID = $('#selectDebitAnalyticalUnits  option:selected').val();
    if (AUnitQID === null || AUnitQID === 'undefined' || AUnitQID === "Select")
        argument.push('');
    else
        argument.push(AUnitQID);//AUnitQID 18

    argument.push('');//BankAccountQID 19
    argument.push('');//Balance 20
    argument.push('D');//BalanceImpact 21
    argument.push('');//LocalBalance 22
    argument.push('D');//LocalBalanceImpact 23
    argument.push('');//ValuePCT 24

    let Date = $('#inputDate').val();//Date
    if (Date === null || Date === "undefined")
        argument.push('');
    else
        argument.push(Date); // 25

    let Description = $('#textareaDescriptionDetail').val();
    if (Description === null || Description === "" || Description === "undefined") {
        let DescriptionEntries = $('#textareaDescription').val();
        argument.push(DescriptionEntries);
    }
    else
        argument.push(Description);//Description 26

    //let SystemDescription = $('#textareaDescriptionDetail').text();
    argument.push('');//SystemDescription 27

    argument.push('');//SourceDetailID 28
    argument.push('');//iEntry 29
    argument.push('');//iEntryTime 30
    argument.push('');//iEntrySystem 31 
    argument.push('');//iEntryDevice 32



    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Ins";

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
                //ShowEntriesDetail(response.d);
                ShowEntriesDetail(response.d);
                ClearAllfeilds_EntryDetail();
                Entries_Qry_form_AfterinsertDetail();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });
}
function Entries_Detail_Credit_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);
    var argument = [];

    let ChartQID = $('#labelChart').text();
    argument.push(ChartQID);////ChartQID

    let EntryQID = $('#labelQID').text();
    argument.push(EntryQID);////EntryQID

    argument.push('');//DetailID
    argument.push('');//YearQID
    argument.push('');//PeriodQID
    argument.push('1');//Sort

    var AccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(AccountantQID);//AccountantQID 
    // argument.push('');//AccountantQID 
    argument.push('C');//Impact

    let AccountCreditQID = $('#selectAccountCredit  option:selected').val();//AccountQID
    if (AccountCreditQID === null || AccountCreditQID === 'undefined' || AccountCreditQID === "Select") {
        argument.push('');
    }
    else
        argument.push(AccountCreditQID);

    let ValueGG = $('#inputEntriesDetailValue').val();
    argument.push(ValueGG);//Value

    argument.push('');//LocalValue
    argument.push('');//ImpactValue
    argument.push('');//ImpactLocalValue

    let CurrencyCredit = $('#selectCurrencyCredit  option:selected').val();//CurrencyQID
    if (CurrencyCredit === null || CurrencyCredit === 'undefined' || CurrencyCredit === "Select")
        argument.push('');
    else
        argument.push(CurrencyCredit);

    //argument.push('');//CurrencyQID
    argument.push('');//Exchange

    let ExchangeValue = $('#inputExchangeValueCredit').val();
    argument.push(ExchangeValue);//ExchangeValue
    //argument.push('');//ExchangeValue
    let AnalyticalQID = $('#selectDebitAnalyticals  option:selected').val();
    if (AnalyticalQID === null || AnalyticalQID === 'undefined' || AnalyticalQID === "Select")
        argument.push('');
    else
        argument.push(AnalyticalQID);//AnalyticalQID 17

    let AUnitQID = $('#selectDebitAnalyticalUnits  option:selected').val();
    if (AUnitQID === null || AUnitQID === 'undefined' || AUnitQID === "Select")
        argument.push('');
    else
        argument.push(AUnitQID);//AUnitQID 18
    argument.push('');//BankAccountQID
    argument.push('');//Balance
    argument.push('C');//BalanceImpact
    argument.push('');//LocalBalance
    argument.push('C');//LocalBalanceImpact
    argument.push('');//ValuePCT

    let Date = $('#inputDate').val();//Date
    if (Date === null || Date === "undefined")
        argument.push('');
    else
        argument.push(Date);

    let Description = $('#textareaDescriptionDetail').val();
    if (Description === null || Description === "" || Description === "undefined") {
        let DescriptionEntries = $('#textareaDescription').val();
        argument.push(DescriptionEntries);
    }
    else
        argument.push(Description);//Description

    //let SystemDescription = $('#textareaDescriptionDetail').text();
    argument.push('');//SystemDescription

    argument.push('');//SourceDetailID
    argument.push('');//iEntry
    argument.push('');//iEntryTime
    argument.push('');//iEntrySystem
    argument.push('');//iEntryDevice

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Ins";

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
                ShowEntriesDetail(response.d);
                ClearAllfeilds_EntryDetail();
                Entries_Qry_form_AfterinsertDetail();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });
}

//Get By ID
function Entries_Qry_form_AfterinsertDetail() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();


    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    //var rows = jQuery.parseJSON(result);
    //var row = rows.iData[0];
    //var ChartQID = row.ChartQID;
    //var EntryQID = row.EntryQID;



    //var result = arg.split(';');
    //alert('ChartQID = ' + argu[0] + ', iQID = ' + argu[1]);
    let iQID = $('#labelQID').text();
    let ChartQID = $('#labelChart').text();
    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//iQID
    argument.push('');//YearQID
    argument.push('');//PeriodQID
    argument.push('');//AccountantQID
    argument.push('');//ByAccountantQID
    argument.push('');//CurrencyQID
    argument.push('');//AccountQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    //argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    argument.push('');//argumentyear
    argument.push('');//argumentperiods

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Qry";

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
                GetEntriesform(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });
}
function Entries_Qry_form(event, arg) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var ChartQID = '';
    var iQID = '';

    if (arg !== '') {
        var argu = arg.split(';');
        ChartQID = argu[0];
        iQID = argu[1];
    }
    else {
        ChartQID = $('#inputhiddenChartQID').val();
        iQID = $('#labelQID').text();
    }

    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//iQID
    argument.push('');//YearQID
    argument.push('');//PeriodQID
    argument.push('');//AccountantQID
    argument.push('');//ByAccountantQID
    argument.push('');//CurrencyQID
    argument.push('');//AccountQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    argument.push('');//argumentyear
    argument.push('');//argumentperiods

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    let includeClosedTransactions = '';
    if ($("#checkboxClosedTransactions").is(':checked'))
        includeClosedTransactions = true;
    else
        includeClosedTransactions = false;


    var srv = "";
    if (!includeClosedTransactions) {
        srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Qry";
    }
    else {
        srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_closed_Qry";
    }


    //var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Qry";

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
                if (event === 'DeleteCick')
                    DeleteEntryhidden(response.d);
                else {
                    GetEntriesform(response.d);
                    Entries_Detail_Qry(ChartQID, iQID);
                    Entry_Analytical_Qry(arg);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}
function GetEntriesform(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    var htmlrow = '';

    var row = rows.iData[0];

    let ChartQID = row.ChartQID;
    let iQID = row.iQID;
    let iUID = row.iUID;
    let YearQID = row.YearQID;
    let PeriodQID = row.PeriodQID;
    let Date = row.Date;
    let Description = row.Description;
    let SystemDescription = row.SystemDescription;
    let AccountantQID = row.AccountantQID;
    let ByAccountantQID = row.ByAccountantQID;
    let IsConfirmeds = row.IsConfirmed;
    let CurrencyQID = row.CurrencyQID;
    let AccountQID = row.AccountQID;
    let AnalyticalQID = row.AnalyticalQID;
    let AUnitQID = row.AUnitQID;
    let BankAccountQID = row.BankAccountQID;
    let ClassQID = row.ClassQID;
    let CategoryQID = row.CategoryQID;
    let TotalDebit = row.TotalDebit;
    let TotalCredit = row.TotalCredit;
    let ValueDiff = row.ValueDiff;
    let IsClosed = row.IsClosed;
    let iAccountQID = row.iAccountQID;
    let iEntry = row.iEntry;
    let iEntryTime = row.iEntryTime;
    let iEntrySystem = row.iEntrySystem;
    let iEntryDevice = row.iEntryDevice;
    let iModify = row.iModify;
    let iModifyTime = row.iModifyTime;
    let iModifySystem = row.iModifySystem;
    let iModifyDevice = row.iModifyDevice;
    let ChartQID_Name = row.ChartQID_Name;
    let CategoryQID_Name = row.CategoryQID_Name;
    let ClassQID_Name = row.ClassQID_Name;
    let AccountantQID_Note = row.AccountantQID_Note;
    let ByAccountantQID_Note = row.ByAccountantQID_Note;
    let YearQID_Name = row.YearQID_Name;
    let PeriodQID_Name = row.PeriodQID_Name;
    let AccountQID_Name = row.AccountQID_Name;
    let iAccountQID_Name = row.iAccountQID_Name;
    let CurrencyQID_Name = row.CurrencyQID_Name;
    let AnalyticalQID_Name = row.AnalyticalQID_Name;
    let AUnitQID_Name = row.AUnitQID_Name;

    let ReferenceModule = row.ReferenceModule;
    let ReferenceID = row.ReferenceID;
    let ReferenceDate = row.ReferenceDate;


    $('#fileUploadContianer').html('');
    let path = window.location.href.split('/');
    let _Module = path[path.length - 2] + '-' + path[path.length - 1];
    let cred = jQuery('#inputhiddenCredential').val().replaceAll('"', "|");

    let uploadIfame = `<iframe src="/iComponents/File_Upload?parmams=ReferenceID:|${iUID}|,ReferenceModule:|${_Module}|,SourceQID1:|${ChartQID}|,SourceQID2:|${iQID}|,SourceQID3:null,SourceSID:null,SourceID:null,iAccountQID:|${iAccountQID}|&cred=${cred}&ReferenceDate=${Date}"
                            width="100%" height="750px"
                        ></iframe>`;
    $('#fileUploadContianer').append(uploadIfame);


    jQuery('#inputDate').val(Date);
    jQuery('#labelIUID').html(iUID);
    jQuery('#h6iuid').html(iUID);
    jQuery('#h6date').html(Date);
    jQuery('#labelDiff').html(ValueDiff);
    jQuery('#labelTotalCredit').html(TotalCredit);
    jQuery('#labelTotalDebit').html(TotalDebit);
    jQuery('#labelTotalCredit1').html(TotalCredit);
    jQuery('#labelTotalDebit1').html(TotalDebit);
    jQuery('#labelisConfirm').html(IsConfirmeds);
    jQuery('#selectCurrancy').html(CurrencyQID).trigger('change');
    jQuery('#labelyear').html(YearQID_Name);
    jQuery('#labelperiod').html(PeriodQID_Name);
    jQuery('#labelisClosed').html(IsClosed);
    jQuery('#textareaDescription').html(Description);
    jQuery('#selectAnalyticalUnits').val(AUnitQID).trigger('change');
    jQuery('#selectAnalyticals').val(AnalyticalQID).trigger('change');
    jQuery('#selectBank').val(BankAccountQID).trigger('change');
    jQuery('#selectClass').val(ClassQID).trigger('change');
    jQuery('#selectCategory').val(CategoryQID).trigger('change');
    jQuery('#selectAccount').val(AccountQID).trigger('change');
    jQuery('#labelYearQID').html(YearQID);
    jQuery('#labelQID').html(iQID);
    jQuery('#labelChart').html(ChartQID);
    jQuery('#labelBeriods').html(PeriodQID);
    jQuery('#labelByAccountant').html(ByAccountantQID);
    jQuery('#labelAccountant').html(AccountantQID);
    jQuery('#labelAnalytical').html(AnalyticalQID);
    jQuery('#labelAccount').html(AccountQID);
    jQuery('#labelCurrency').html(CurrencyQID);
    jQuery('#labelCategory').html(CategoryQID);
    jQuery('#labelClass').html(ClassQID);
    jQuery('#labelAUnit').html(AUnitQID);
    jQuery('#labeliEntry').html(iEntry);
    jQuery('#labeliEntryTime').html(iEntryTime);
    jQuery('#labeliEntrySystem').html(iEntrySystem);
    jQuery('#labeliEntryDevice').html(iEntryDevice);
    jQuery('#labeliModify').html(iModify);
    jQuery('#labeliModifyTime').html(iModifyTime);
    jQuery('#labeliModifySystem').html(iModifySystem);
    jQuery('#labeliModifyDevice').html(iModifyDevice);

    let checkAccountantQID = $('#inputhiddenAccountantsQID').val();
    if (IsConfirmeds !== "False") {
        jQuery('#buttonDeleteForm').prop('disabled', true);
        jQuery('#buttonSaveandNewForm').prop('disabled', true);
        jQuery('#buttonSaveForm').prop('disabled', true);
        jQuery('#buttonConfirmForm').prop('disabled', true);
        jQuery('#savedetail').prop('disabled', true);
        jQuery('#saveEntryAnalytical').prop('disabled', true);
    }
    else if (IsConfirmeds === "False" && checkAccountantQID === ByAccountantQID && checkAccountantQID === AccountantQID) {
        jQuery('#buttonDeleteForm').prop('disabled', false);
        jQuery('#buttonSaveandNewForm').prop('disabled', false);
        jQuery('#buttonSaveForm').prop('disabled', false);
        jQuery('#buttonConfirmForm').prop('disabled', false);
        jQuery('#savedetail').prop('disabled', false);
        jQuery('#saveEntryAnalytical').prop('disabled', false);

    }
    else if (IsConfirmeds === "False" && checkAccountantQID !== ByAccountantQID && checkAccountantQID !== AccountantQID) {
        jQuery('#buttonDeleteForm').prop('disabled', true);
        jQuery('#buttonSaveandNewForm').prop('disabled', true);
        jQuery('#buttonSaveForm').prop('disabled', true);
        jQuery('#buttonConfirmForm').prop('disabled', false);
        jQuery('#savedetail').prop('disabled', true);
        jQuery('#saveEntryAnalytical').prop('disabled', true);
    }

    $('#inputReferenceModule').val(ReferenceModule);
    $('#inputReferenceID').val(ReferenceID);
    $('#inputReferenceDate').val(ReferenceDate);
}

//Confirm
function Entries_Confirm() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);
    let valueCredit = $('#labelTotalCredit').text();
    let valueDebit = $('#labelTotalDebit').text();
    if (valueCredit === 0 && valueDebit === 0) {

        //alert("Can not Confirm value = 0");
        AlertDissmissalText("Can not Confirm value = 0.", "Warning", "#divEntries", "before");
        $('#closeform').click();
        return;
    }
    if (valueCredit !== valueDebit) {

        //alert("Can not Confirm value = 0");
        AlertDissmissalText("Can not Confirm value unbalanced.", "Warning", "#divEntries", "before");
        $('#closeform').trigger("click");
        return;
    }

    else {
        var argument = [];

        let ChartQID = $('#inputhiddenChartQID').val();
        argument.push(ChartQID);////ChartQID
        let QIDConfirm = $('#labelQID').text();
        argument.push(QIDConfirm);////iQID

        var AccountantQID = $('#inputhiddenAccountantsQID').val();
        argument.push(AccountantQID);////AccountantQID

        argument.push('');////iEntry

        var data = { Credential: arr, Data: argument };
        var datastr = JSON.stringify(data);
        var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Confirm";
        let url = '/GLD-Entries/Entry_Print/' + ChartQID + '/' + QIDConfirm;
        console.log(url);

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
                    GetEntriesform(response.d);
                    window.open(url, '_blank');
                    Entries_Qry(response.d);
                },
                error: function (response, status, err) {
                    AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                }
            });
    }

}
function Entries_Confirm_Grid(confirmargument) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argu = confirmargument.split(';');
    //alert('ChartQID = ' + argu[0] + ', iQID = ' + argu[1]);

    var ChartQID = argu[0];
    var iQID = argu[1];
    var TotalDebit = argu[2];
    var TotalCredit = argu[3];
    var ValueDiff = argu[4];
    if (TotalDebit === 0 && TotalCredit === 0) {
        //alert("Can not Confirm value = 0");
        AlertDissmissalText("Can not Confirm value = 0.", "Warning", "#divEntries", "before");
        return;
    }
    if (ValueDiff > 0 || ValueDiff < 0) {
        //alert("Can not Confirm value = 0");
        AlertDissmissalText("Can not Confirm value unbalanced.", "Warning", "#divEntries", "before");
        return;
    }
    else {
        var argument = [];
        argument.push(ChartQID);////ChartQID
        let QIDConfirm = $('#labelQID').text();
        argument.push(iQID);////iQID

        var AccountantQID = $('#inputhiddenAccountantsQID').val();
        argument.push(AccountantQID);////AccountantQID

        argument.push('');////iEntry

        var data = { Credential: arr, Data: argument };
        var datastr = JSON.stringify(data);
        var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Confirm";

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

                    Entries_Qry(response.d);
                },
                error: function (response, status, err) {
                    AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                }
            });
    }

}
//Print
function Entries_Print() {
    let iQID = $('#labelQID').text();
    let ChartQID = $('#inputhiddenChartQID').val();
    let url = '/GLD-Entries/Entry_Print/' + ChartQID + '/' + iQID;
    window.open(url, '_blank');
}
//Rebalace
function Entries_Rebalance() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];

    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);////ChartQID
    let QIDConfirm = $('#labelQID').text();
    argument.push(QIDConfirm);////iQID

    var AccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(AccountantQID);////AccountantQID

    argument.push('');////iEntry

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Rebalance";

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
                ShowRebalanceMessage(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}
function ShowRebalanceMessage(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    AlertDissmissalText(msg, cls, "#divEntries", "before");

}

//Select Commands
function Accountants_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];

    argument.push('');//iQID
    argument.push('');//ContactQID
    //argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//Current Accountant


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accountants.asmx/iGld_Accountants_Qry";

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
                ShowAccountants(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}
function Account_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID
    argument.push('');//iQID
    argument.push('');//ParentAccountQID
    argument.push('');//AccountantQID
    argument.push('');//CurrencyQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//BankAccountQID
    argument.push('');//ClassQID 
    argument.push('');//CategoryQID 
    argument.push('');//ClosingAccountQID
    argument.push('');//Top
    argument.push('iSub = 0');//Where
    //BankAccountQID IS NULL
    argument.push('');//Keyword
    argument.push('ORDER BY IUID');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry";
    ShowProgressSmall("#divselectCurrancy");
    ShowProgressSmall("#divselectAccountDebit");
    ShowProgressSmall("#divselectAccountCredit");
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
                ShowAccount(response.d);
                ShowAccountDebit(response.d);
                ShowAccountCredit(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}
function Accountants_Check_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];

    argument.push('');//iQID
    argument.push('');//ContactQID
    //argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('true');//Current Accountant
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accountants.asmx/iGld_Accountants_Qry";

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
                // $('#inputhiddenAccountants').val(response.d);
                GetAccountants(response.d);
                Accountants_Qry();
                Analyticals_Qry('ready');
                Account_Qry();
                Analyticals_Qry('detail');
                //Analytical_Units_Qry();
                Entry_Categories_Qry();
                Entry_Classes_Qry();
                Currencies_Qry();
                Entries_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}
function GetAccountants(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    if (rows.iData.length === 0) {
        $('#AuthorizationModal').modal('show');
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    //var rowuser = CurrentAccountant.iData[0];
    var iQID = row["iQID"];
    var Name = row["ContactQID_Name"];
    var iAccountQID = row["iAccountQID"];

    let CurrentAccountantQID = $('#inputhiddenAccountantsQID').val();
    let CurrentAccountantName = $('#inputhiddenAccountantsName').val();

    $('#inputhiddeniAccountQID').val(iAccountQID);


    if (CurrentAccountantQID === '')
        $('#inputhiddenAccountantsQID').val(iQID);

    if (CurrentAccountantName === '')
        $('#inputhiddenAccountantsName').val(Name);
}
function Currencies_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];

    argument.push('');//iQID
    argument.push('');//CountryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Currencies.asmx/iBas_Currencies_Qry";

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
                ShowCurrencies(response.d);
                ShowCurrenciesDebit(response.d);
                ShowCurrenciesCredit(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}
function Analyticals_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];

    argument.push('');//ChartQID
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Analyticals.asmx/iGld_Analyticals_Qry";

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
                if (event === 'detail')
                    ShowAnalyticals(response.d);
                else
                    ShowFilterAnalyticals(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}
function Analytical_Units_Qry(AnalyticalQID, event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];

    argument.push('');//ChartQID
    if (AnalyticalQID === null || AnalyticalQID === 'undefined' || AnalyticalQID === "Select")
        argument.push('');//AnalyticalQID
    else
        argument.push(AnalyticalQID);
    argument.push('');//iQID
    argument.push('');//ParentUnitQID
    argument.push('');//ClosingAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Analytical_Units.asmx/iGld_Analytical_Units_Qry";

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
                if (event === 'ready')
                    ShowAnalyticalUnitsFilter(response.d);
                else
                    ShowAnalyticalUnits(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}
function Entry_Categories_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];

    argument.push('');//ChartQID
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Categories.asmx/iGld_Entry_Categories_Qry";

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
                ShowEntryCategories(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}
function Entry_Classes_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];

    argument.push('');//ChartQID
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Classes.asmx/iGld_Entry_Classes_Qry";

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
                ShowEntryClasses(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

//Details
function ShowCurrencies(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectCurrancy').html('');
    $('#selectCurrancy').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCurrancy').append(optionCurrancy);

    }
}
function ShowCurrenciesDebit(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectCurrencyDebit').html('');
    $('#selectCurrencyDebit').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCurrencyDebit').append(optionCurrancy);

    }
}
function ShowCurrenciesCredit(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectCurrencyCredit').html('');
    $('#selectCurrencyCredit').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCurrencyCredit').append(optionCurrancy);

    }
}

function ShowAnalyticals(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectAnalyticals').html('');
    $('#selectAnalyticals').append('<option>Select</option>');

    $('#selectDebitAnalyticals').html('');
    $('#selectDebitAnalyticals').append('<option>Select</option>');

    $('#selectCreditAnalyticals').html('');
    $('#selectCreditAnalyticals').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticals = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticals').append(optionAnalyticals);
        $('#selectDebitAnalyticals').append(optionAnalyticals);
        $('#selectCreditAnalyticals').append(optionAnalyticals);

    }
}
function ShowFilterAnalyticals(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectAnalyticalsFilter').html('');
    $('#selectAnalyticalsFilter').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticals = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticalsFilter').append(optionAnalyticals);

    }
}

function ShowAnalyticalUnits(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectAnalyticalUnits').html('');
    $('#selectAnalyticalUnits').append('<option>Select</option>');

    $('#selectDebitAnalyticalUnits').html('');
    $('#selectDebitAnalyticalUnits').append('<option>Select</option>');

    $('#selectCreditAnalyticalUnits').html('');
    $('#selectCreditAnalyticalUnits').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticalUnits = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticalUnits').append(optionAnalyticalUnits);
        $('#selectDebitAnalyticalUnits').append(optionAnalyticalUnits);
        $('#selectCreditAnalyticalUnits').append(optionAnalyticalUnits);

    }
}
function ShowAnalyticalUnitsFilter(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectAnalyticalsUnitFilter').html('');
    $('#selectAnalyticalsUnitFilter').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticalUnits = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticalsUnitFilter').append(optionAnalyticalUnits);

    }
}

function ShowEntryCategories(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectCategory').html('');
    $('#selectCategory').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCategory = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCategory').append(optionCategory);

    }
}
function ShowEntryClasses(result) {

    var rows = jQuery.parseJSON(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectClass').html('');
    $('#selectClass').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionClass = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectClass').append(optionClass);

    }
}
function ShowAccountants(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectAccountantsoption').html('');
    $('#selectAccountantsoption').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.ContactQID_Name;
        var iQID = row.iQID;
        var op = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAccountantsoption').append(op);
    }
    //var CurrentAccountant
    //CurrentAccountant = $('#inputhiddenAccountants').val();
    //CurrentAccountant = jQuery.parseJSON(CurrentAccountant);

    //var rowuser = CurrentAccountant.iData[0];
    //var iQID = rowuser.iQID;
    //var Name = rowuser.ContactQID_Name;
    let AccountantsiQID = $('#inputhiddenAccountantsQID').val();
    let AccountantsName = $('#inputhiddenAccountantsName').val();
    $('#h6AccountantName').html(AccountantsName);
    //$('#selectAccountantsoption').val(AccountantsiQID);
    //$("#selectAccountantsoption").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //});
    Entries_Qry();
}
function ShowAccount(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectAccount').html('');
    $('#selectAccount').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Name = row.Name;
        var op = '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';

        $('#selectAccount').append(op);
    }


}
function ShowAccountDebit(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectAccountDebit').html('');
    $('#selectAccountDebit').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Name = row.Name;
        var op = '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';

        $('#selectAccountDebit').append(op);
    }


}
function ShowAccountCredit(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectAccountCredit').html('');
    $('#selectAccountCredit').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Name = row.Name;
        var op = '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';

        $('#selectAccountCredit').append(op);
    }


}

function ShowFesicalYear(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    let row = rows.iPeriod[0];
    let Name = row.Name;
    jQuery('#fiscalyear').html(Name);
}
function ShowFesicalPeriods(result) {


    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    var row = rows.iYEAR[0];
    var name = row.Name;

    jQuery('#fiscalperiods').html(name);
}
function ShowEntries(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;


    jQuery('#tableEntries tbody').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    var NumberOfTable = rows.NoOfRecord;
    var NumberOfsearch = rows.ResultNoOfRecord;
    var NumberOfGrid = rows.NoOfRecordGrid;
    var AccountName = rows.iAccountName;
    var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        let ChartQID = row["ChartQID"];
        let iQID = row["iQID"];
        let Date = row["Date"];
        let Description = row["Description"];
        let TotalDebit = row["TotalDebit"];
        let TotalCredit = row["TotalCredit"];
        let ValueDiff = row["ValueDiff"];
        let iUID = row["iUID"];
        let AccountantQID = row["AccountantQID"];
        let ByAccountantQID = row["ByAccountantQID"];
        let IsConfirmedD = row["IsConfirmed"];
        let ReferenceID = row["ReferenceID"];


        let checkAccountantQID = $('#inputhiddenAccountantsQID').val();
        var PeriodQID_Name = row["PeriodQID_Name"]
        htmlrow += '<tr style="color:Black" id="trEntry_' + iQID + '">';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' +
            `<div class="row">
                       <div class="col-12">
                           <span>${iUID}</span>
                       </div>
                        <div class="col-12">
                             <span>${Date}</span>
                        </div>
                    </div>` +
            '</td>';
        htmlrow += '<td>' + PeriodQID_Name + '</td>';
        //htmlrow += '<td>' + Date + '</td>';
        htmlrow += '<td>' + TotalDebit + '/' + TotalCredit + '</td>';
        // htmlrow += '<td>' +  + '</td>';
        htmlrow += '<td>' + ValueDiff + '</td>';
        htmlrow += '<td>' + Description + '</td>';
        htmlrow += '<td>' + ReferenceID + '</td>';

        if (IsConfirmedD === "False" || IsConfirmedD === false) {
            if (checkAccountantQID === ByAccountantQID || checkAccountantQID === AccountantQID) {
                htmlrow += '<td>';
                htmlrow += '<button type="button" data-toggle="modal" data-target="#exampleModal" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ChartQID + ';' + iQID + '"onclick="Entries_Qry_form(' + "''" + ', this.name)" ><i class="ti-pencil-alt"></i></button>';
                htmlrow += '<button type="button" name="' + ChartQID + ';' + iQID + '" onclick="Entries_Qry_form(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" data-whatever="@mdo" ><i class="ti-trash"></i></button>';
                htmlrow += '<button type="button" name="' + ChartQID + ';' + iQID + ';' + TotalDebit + ';' + TotalCredit + ';' + ValueDiff + '"  onclick="Entries_Confirm_Grid(this.name)" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name=" style="top:5px; border-radius:5px"><i class="fas fa-check"></i></button>';
                htmlrow += '<a href="/GLD-Entries/Entry_Print/' + ChartQID + '/' + iQID + '" target="_blank" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2"><i class="icon-printer"></i></a>';
                htmlrow += '</td>';
            }
            else {
                htmlrow += '<td>';
                htmlrow += '<button type="button" data-toggle="modal" data-target="#exampleModal" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ChartQID + ';' + iQID + '"onclick="Entries_Qry_form(' + "''" + ', this.name)" ><i class="ti-pencil-alt"></i></button>';
                htmlrow += '<a href="/GLD-Entries/Entry_Print/' + ChartQID + '/' + iQID + '" target="_blank" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2"><i class="icon-printer"></i></a>';
                htmlrow += '</td>';
            }
        }
        else {
            htmlrow += '<td>';
            htmlrow += '<button type="button" data-toggle="modal" data-target="#exampleModal" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ChartQID + ';' + iQID + '"onclick="Entries_Qry_form(' + "''" + ', this.name)" ><i class="ti-pencil-alt"></i></button>';
            htmlrow += '<a href="/GLD-Entries/Entry_Print/' + ChartQID + '/' + iQID + '" target="_blank" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" ><i class="icon-printer"></i></a>';
            htmlrow += '</td>';
        }

        htmlrow += '</tr>';

    }

    jQuery('#tableEntries tbody').html(htmlrow);
    jQuery('#atotalnumberTable').html(NumberOfTable);
    jQuery('#atotalnumbersearch').html(NumberOfsearch);
    jQuery('#spantotalnumberGrid').html(NumberOfGrid);
    jQuery('#h4AccountName').html(AccountName);

}
function ShowEntriesDetail(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }


    var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var ChartQID = row["ChartQID"];
        var EntryQID = row["EntryQID"];
        var DetailID = row["DetailID"];
        var Value = row["Value"];
        var Impact = row["Impact"];
        var LocalValue = row["LocalValue"];
        var Description = row["Description"];
        var AccountQID_Name = row["AccountQID_Name"];
        var AccountQID_iUID = row["AccountQID_iUID"];
        var DebitValue = row["DebitValue"];
        var CraidetValue = row["CraidetValue"];

        var DebitLocalValue = row["DebitLocalValue"];
        var CraidetLocalValue = row["CraidetLocalValue"];
        var CurrencyQID_Name = row["CurrencyQID_Name"];
        var ExchangeValue = row["ExchangeValue"];
        let checkAccountantQID = $('#inputhiddenAccountantsQID').val();
        let IsConfirmedD = jQuery('#labelisConfirm').html();
        let ByAccountantQID = jQuery('#labelByAccountant').html();
        let AccountantQID = jQuery('#labelAccountant').html();

        htmlrow += '<tr id="trEntrieDetail_' + DetailID + '">';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' +
            `<div class="row">
                       <div class="col-12">
                           <span>${AccountQID_iUID}</span>
                       </div>
                        <div class="col-12">
                             <span>${AccountQID_Name}</span>
                        </div>
                        <div class="col-12">
                             <span>${Description}</span>
                        </div>
                    </div>` +
            '</td>';
        //htmlrow += '<td>' + Value + '</td>';
        //htmlrow += '<td>' + LocalValue + '</td>';
        htmlrow += '<td>' +
            `<div class="row">
                       <div class="col-12">
                           <span>${DebitValue}</span>
                       </div>
                        <div class="col-12">
                             <span>${DebitLocalValue}</span>
                        </div>
                    </div>` +
            '</td>';
        htmlrow += '<td>' +
            `<div class="row">
                       <div class="col-12">
                           <span>${CraidetValue}</span>
                       </div>
                        <div class="col-12">
                             <span>${CraidetLocalValue}</span>
                        </div>
                    </div>` +
            '</td>';
        htmlrow += '<td>' + CurrencyQID_Name + '/' + ExchangeValue + '</td>';
        //htmlrow += '<td>' + ExchangeValue + '</td>';



        if (IsConfirmedD === "False" && (checkAccountantQID === ByAccountantQID || checkAccountantQID === AccountantQID)) {
            htmlrow += '<td><button type="button" name="' + ChartQID + ';' + EntryQID + ';' + DetailID + '" onclick="DeletEntrieDetail(this.name)" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" ><i class="ti-trash"></i></button></td>';
        }
        else {
            htmlrow += '<td></td>';
        }
        htmlrow += '</tr>';

    }

    jQuery('#tbodyEntries_detail').html(htmlrow);

}

//Delete
function DeleteEntryhidden(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    var row = rows.iData[0];
    //let stringRow = JSON.stringify(rows.iData[0]);
    //let row = JSON.parse(stringRow);


    var ChartQID = row.ChartQID;
    $('#inputhiddenChartDelete').val(ChartQID);

    var iQID = row.iQID;
    $('#inputhiddeniQIDDelete').val(iQID);

}

function DeletEntrie() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();



    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    //var argu = Deleteargument.split(';');
    ////alert('ChartQID = ' + argu[0] + ', iQID = ' + argu[1]);

    var ChartQID = $('#inputhiddenChartDelete').val();
    var iQID = $('#inputhiddeniQIDDelete').val();
    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//iQID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Del";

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
                //checkDeleteEntrie(response.d);
                $('#resultLbl').text(' success: 1 Row was Deleted');
                $('#trEntry_' + iQID).remove();
                Entries_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}
function DeletEntrieDetail(Deleteargument) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();



    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argu = Deleteargument.split(';');
    //alert('ChartQID = ' + argu[0] + ', iQID = ' + argu[1]);

    var ChartQID = argu[0];
    var EntryQID = argu[1];
    var DetailID = argu[2];
    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(EntryQID);//EntryQID
    argument.push(DetailID);//DetailID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Del";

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
                //checkDeleteEntrie(response.d);
                $('#trEntrieDetail_' + DetailID).remove();

            },

            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });
    Entries_Qry_form_AfterinsertDetail();

}

//Clear
function ClearAllfeilds() {
    $('#fileUploadContianer').html('');

    jQuery('#inputDate').datepicker('setDate', 'today');
    jQuery('#labelIUID').html('');
    jQuery('#h6iuid').html('');
    jQuery('#h6date').html('');
    jQuery('#labelDiff').html('');
    jQuery('#labelTotalCredit').html('');
    jQuery('#labelTotalDebit').html('');
    jQuery('#labelTotalCredit1').html('');
    jQuery('#labelTotalDebit1').html('');
    jQuery('#labelisConfirm').html('');
    jQuery('#selectCurrancy').val(null).trigger('change');
    jQuery('#labelyear').html('');
    jQuery('#labelperiod').html('');
    jQuery('#labelisClosed').html('');
    jQuery('#textareaDescription').val('');
    jQuery('#selectAccount').val(null).trigger('change');
    jQuery('#selectAnalyticalUnits').val(null).trigger('change');
    jQuery('#selectAnalyticals').val(null).trigger('change');
    jQuery('#selectBank').val(null).trigger('change');
    jQuery('#selectClass').val(null).trigger('change');
    jQuery('#selectCategory').val(null).trigger('change');
    jQuery('#labelYearQID').html('');
    jQuery('#labelQID').html('');
    jQuery('#labelChart').html('');
    jQuery('#labelBeriods').html('');
    jQuery('#labelByAccountant').html('');
    jQuery('#labelAccountant').html('');
    jQuery('#labelAnalytical').html('');
    jQuery('#labelAccount').html('');
    jQuery('#labelCurrency').html('');
    jQuery('#labelCategory').html('');
    jQuery('#labelClass').html('');
    jQuery('#labelAUnit').html('');
    jQuery('#labeliEntry').html('');
    jQuery('#labeliEntryTime').html('');
    jQuery('#labeliEntrySystem').html('');
    jQuery('#labeliEntryDevice').html('');
    jQuery('#labeliModify').html('');
    jQuery('#labeliModifyTime').html('');
    jQuery('#labeliModifySystem').html('');
    jQuery('#labeliModifyDevice').html('');
    jQuery('#selectAccountDebit').val(null).trigger('change');
    jQuery('#selectAccountCredit').val(null).trigger('change');

    jQuery('#selectDebitAnalyticals').val(null).trigger('change');
    jQuery('#selectDebitAnalyticalUnits').val(null).trigger('change');
    jQuery('#selectCreditAnalyticals').val(null).trigger('change');
    jQuery('#selectCreditAnalyticalUnits').val(null).trigger('change');
    jQuery('#inputEntriesDetailValue').val('');
    jQuery('#textareaDescriptionDetail').text('');
    jQuery('#tbodyEntries_detail').html('');
    jQuery('#tbodyEntriesAnalytical').html('');
    jQuery('#inputEntriesDetailValue').val('0');
    jQuery('#textareaDescriptionDetail').val('');
    jQuery('#buttonDeleteForm').prop('disabled', false);
    jQuery('#buttonSaveandNewForm').prop('disabled', false);
    jQuery('#buttonSaveForm').prop('disabled', false);
    jQuery('#buttonConfirmForm').prop('disabled', false);
    $('#selectAnalyticalUnits').prop('disabled', true);
    jQuery('#savedetail').prop('disabled', false);
    jQuery('#saveEntryAnalytical').prop('disabled', false);
    Currencies_Qry();

    jQuery('#inputReferenceModule').val('');
    jQuery('#inputReferenceID').val('');
    jQuery('#ReferenceDate').val('');

}
function ClearAllfeilds_EntryDetail() {
    jQuery('#textareaDescriptionDetail').val('');
    jQuery('#inputExchangeValueCredit').val('1');
    jQuery('#inputExchangeValueDebit').val('1');
    jQuery('#selectCurrencyDebit').html('Select');
    jQuery('#selectCurrencyCredit').html('Select');
    Currencies_Qry();
}


function Entries_Unconfirm() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);
    var argument = [];

    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);////ChartQID
    let QIDConfirm = $('#labelQID').text();
    argument.push(QIDConfirm);////iQID

    var AccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(AccountantQID);////AccountantQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Sp_Unconfirm";
    //let url = '/GLD-Entries/Entry_Print/' + ChartQID + '/' + QIDConfirm;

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
                let message = JSON.parse(response.d);
                //jQuery('#trEntry_' + iQID).remove();
                AlertDissmissalText(message.iMessage, "Success", "#divEntries", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });


}

function Entries_Acquire() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];

    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);////ChartQID
    let QIDConfirm = $('#labelQID').text();
    argument.push(QIDConfirm);////iQID

    var AccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(AccountantQID);////AccountantQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Sp_Acquire";
    //let url = '/GLD-Entries/Entry_Print/' + ChartQID + '/' + QIDConfirm;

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
                let message = JSON.parse(response.d);
                //jQuery('#trEntry_' + iQID).remove();
                AlertDissmissalText(message.iMessage, "Success", "#divEntries", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });


}

function Entries_Archive() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];

    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);////ChartQID
    let QIDConfirm = $('#labelQID').text();
    argument.push(QIDConfirm);////iQID

    var AccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(AccountantQID);////AccountantQID


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Sp_Archive";
    //let url = '/GLD-Entries/Entry_Print/' + ChartQID + '/' + QIDConfirm;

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
                let message = JSON.parse(response.d);
                //jQuery('#trEntry_' + iQID).remove();
                AlertDissmissalText(message.iMessage, "Success", "#divEntries", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });


}

function Entries_Reverse() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];

    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);////ChartQID
    let iQID = $('#labelQID').text();
    argument.push(iQID);////iQID

    var AccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(AccountantQID);////AccountantQID

    argument.push('');////NewQID
    argument.push('');////Date

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Sp_Reverse";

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
                let message = JSON.parse(response.d);
                jQuery('#trEntry_' + iQID).remove();
                AlertDissmissalText(message.iMessage, "Success", "#divEntries", "before");
                //Showinsertingrid(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}
