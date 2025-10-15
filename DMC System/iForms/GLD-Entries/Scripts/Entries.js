jQuery(window).ready(
    function () {
        $('#tableEntries').DataTable();
        InitEntries();
        $('#selectAccountCredit').select2({
            dropdownParent: $('#exampleModal')
        });

        $('#selectAccountDebit').select2({
            dropdownParent: $('#exampleModal')
        });

        $('#selectCurrancy').select2({
            dropdownParent: $('#exampleModal')
        });

        $('#selectAnalyticals').select2({
            dropdownParent: $('#exampleModal')
        });

        $('#selectAnalyticalUnits').select2({
            dropdownParent: $('#exampleModal')
        });

        $('#selectBank').select2({
            dropdownParent: $('#exampleModal')
        });

        $('#selectClass').select2({
            dropdownParent: $('#exampleModal')
        });

        $('#selectCategory').select2({
            dropdownParent: $('#exampleModal')
        });

        $('#selectDebitAnalyticals').select2({
            dropdownParent: $('#exampleModal')
        });


        $('#selectDebitAnalyticalUnits').select2({
            dropdownParent: $('#exampleModal')
        });

        $('#selectCreditAnalyticals').select2({
            dropdownParent: $('#exampleModal')
        });


        $('#selectCreditAnalyticalUnits').select2({
            dropdownParent: $('#exampleModal')
        });

        $('#selectCurrencyCredit').select2({
            dropdownParent: $('#exampleModal')
        });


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
                setTimeout(initSelectCommands, 2000);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

function openImportLog() {
    const modal = document.getElementById('importLogModal');
    // هنا بنضيف class "show" اللي يخلي المودال يبان
    modal.classList.add('show');



    Entries_Import_Log_Qry();


}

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

        UpdateChart(ChartName, iQID);
    }
}

function UpdateChart(ChartName, iQID) {
    jQuery('#aChartsModal').text(ChartName);
    $('#inputhiddenChartQID').val(iQID);
    Account_Qry();
    filterAccountsCommands();
    Analyticals_Qry('ready');
    Analyticals_Qry('detail');
    Analyticals_Qry_Debit();
    Analyticals_Qry_Credit();
    Entries_QryChartQID(iQID);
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
                GetAccountants(response.d);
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
    let iQID = row["iQID"];
    let Name = row["ContactQID_Name"];
    let iAccountQID = row["iAccountQID"];

    let CurrentAccountantQID = $('#inputhiddenAccountantsQID').val();
    let CurrentAccountantName = $('#inputhiddenAccountantsName').val();

    $('#inputhiddeniAccountQID').val(iAccountQID);


    if (CurrentAccountantQID === '') {
        $('#inputhiddenAccountantsQID').val(iQID);
    }

    if (CurrentAccountantName === '') {
        $('#inputhiddenAccountantsName').val(Name);
    }
    Entries_Qry();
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
    if (faltyValue(AccountantQID))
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
    if (faltyValue(AnalyticalsQID))
        AnalyticalsQID = '';
    else
        AnalyticalsQID = jQuery('#selectAnalyticalsFilter').val();
    argument.push(AnalyticalsQID);//AnalyticalsQID

    let AnalyticalsUnitQID = $('#selectAnalyticalsUnitFilter').val();
    if (faltyValue(AnalyticalsUnitQID))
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

    if (!faltyValue(selectConfirmed)) {
        if (selectConfirmed === 'Confirm')
            where = 'IsConfirmed = 1';
        else if (selectConfirmed === 'Unconfirm')
            where = 'IsConfirmed = 0';
    }
    let Order = '';
    let selectsorting = $('#selectsorting  option:selected').val();
    if (!faltyValue(selectsorting)) {
        if (selectsorting === 'IUIDDESC')
            Order = 'Order by IUID DESC ';
        else if (selectsorting === 'IUIDASC')
            Order = 'Order by IUID ASC';
        else if (selectsorting === 'DateDESC')
            Order = 'Order by IUID Date DESC';
        else if (selectsorting === 'DateASC')
            Order = 'Order by IUID Date ASC';
    };

    if (!faltyValue(currentDatefrom)) {
        if (where !== '')
            where += ' AND Date >= \'' + currentDatefrom + '\'';
        else
            where = 'Date >= \'' + currentDatefrom + '\'';
    }

    if (!faltyValue(currentDateTo)) {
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
    if (faltyValue(Keyword))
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
                $('#inputhiddenAnalyticalsQID').val(AnalyticalsQID);
                $('#inputhiddenAnalyticalsUnitQID').val(AnalyticalsUnitQID);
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
    if (faltyValue(checkIQID)) { Entries_Insert(); }
    else { Entries_Update(); }
}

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
    if (faltyValue(Date))
        argument.push('');
    else
        argument.push(Date);

    let Description = $('#textareaDescription').val();//Description
    if (faltyValue(Description))
        argument.push('');
    else
        argument.push(Description);


    let SystemDescription = $('#textareaDescription').val();//Date
    if (faltyValue(SystemDescription))
        argument.push('');
    else
        argument.push(SystemDescription);

    let AccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(AccountantQID);////AccountantQID

    argument.push('');////ByAccountantQID
    argument.push('');////IsConfirmed
    argument.push('');////CurrencyQID

    let AccountQID = $('#selectAccount  option:selected').val();//AccountQID
    if (faltyValue(AccountQID))
        argument.push('');
    else
        argument.push(AccountQID);



    let AnalyticalQID = $('#selectAnalyticals  option:selected').val();//AnalyticalQID
    if (faltyValue(AnalyticalQID))
        argument.push('');
    else
        argument.push(AnalyticalQID);


    let AUnitQID = $('#selectAnalyticalUnits  option:selected').val();//AUnitQID
    if (faltyValue(AUnitQID))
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
    if (faltyValue(ReferenceModule))
        argument.push('');
    else
        argument.push(ReferenceModule);////ReferenceModule

    let ReferenceID = $('#inputReferenceID').val();//ReferenceID
    if (faltyValue(ReferenceID))
        argument.push('');
    else
        argument.push(ReferenceID);////ReferenceID

    let ReferenceDate = $('#inputReferenceDate').val();//Date
    if (faltyValue(ReferenceDate))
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
                clearCreditAccount();
                clearDebitAccount();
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
    if (faltyValue(Date))
        argument.push('');
    else
        argument.push(Date);

    let Description = $('#textareaDescription').val();//Description
    if (faltyValue(Description))
        argument.push('');
    else
        argument.push(Description);


    let SystemDescription = $('#textareaDescription').val();//SystemDescription
    if (faltyValue(SystemDescription))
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
    if (faltyValue(ReferenceModule))
        argument.push('');
    else
        argument.push(ReferenceModule);////ReferenceModule

    let ReferenceID = $('#inputReferenceID').val();//ReferenceID
    if (faltyValue(ReferenceID))
        argument.push('');
    else
        argument.push(ReferenceID);////ReferenceID

    let ReferenceDate = $('#inputReferenceDate').val();//Date
    if (faltyValue(ReferenceDate))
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

function Entries_Detail_Save() {
    let IQID = $('#labelQID').text();//AccountQID
    if (faltyValue(IQID)) {
        AlertDissmissalText("Please Insert Entry first.", "Warning", "#savedetail", "before");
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
    if (!faltyValue(AccountDebitQID)) {
        let AnalyticalQID = $('#selectDebitAnalyticals').val();
        let AnalyticalUnlitsQID = $('#selectDebitAnalyticalUnits').val();
        if (!faltyValue(AnalyticalQID) && faltyValue(AnalyticalUnlitsQID)) {
            lertDissmissalText("Debit Analytical Unlits Is Required ", "Warning", "#divDetailsForm", "before");
            return;
        }
        Entries_Detail_Debit_Ins();
    }

    let AccountCreditQID = $('#selectAccountCredit').val();//AccountQID
    if (!faltyValue(AccountCreditQID)) {
        let AnalyticalQID = $('#selectCreditAnalyticals').val();
        let AnalyticalUnlitsQID = $('#selectCreditAnalyticalUnits').val();
        if (!faltyValue(AnalyticalQID) && faltyValue(AnalyticalUnlitsQID)) {
            lertDissmissalText("Credit Analytical Unlits Is Required ", "#divDetailsForm", "before");
            return;
        }
        Entries_Detail_Credit_Ins();
    }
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
    if (faltyValue(Date))
        argument.push('');
    else
        argument.push(Date); //5

    let Description = $('#textareaDescription').val();//Description
    if (faltyValue(Description))
        argument.push('');
    else
        argument.push(Description); //6


    let SystemDescription = $('#textareaDescription').val();//Date
    if (faltyValue(SystemDescription))
        argument.push('');
    else
        argument.push(SystemDescription); //7

    var AccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(AccountantQID);////AccountantQID 8
    argument.push('');////ByAccountantQID 9
    argument.push('');////IsConfirmed 10
    argument.push('');////CurrencyQID 11

    let AccountQID = $('#selectAccount  option:selected').val();//AccountQID
    if (faltyValue(AccountQID))
        argument.push('');
    else
        argument.push(AccountQID); //12

    //argument.push('');////AccountQID


    let AnalyticalQID = $('#selectAnalyticals  option:selected').val();//AnalyticalQID
    if (faltyValue(AnalyticalQID))
        argument.push('');
    else
        argument.push(AnalyticalQID); //13

    let AUnitQID = $('#selectAnalyticalUnits  option:selected').val();//AUnitQID
    if (faltyValue(AUnitQID))
        argument.push('');
    else
        argument.push(AUnitQID); //14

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

//Inset / Update

function Entries_Analytical_Save() {

    let IQID = $('#labelQID').text()//AccountQID
    if (faltyValue(IQID === null)) {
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
    if (faltyValue(AnalyticalQID))
        argument.push('');
    else
        argument.push(AnalyticalQID);// AnalyticalQID


    let AUnitQID = $('#selectAnalyticalUnits  option:selected').val();//AUnitQID
    if (faltyValue(AUnitQID))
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
            htmlrow += '<button type="button" data-toggle="modal" data-target="#exampleModal" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ChartQID + ';' + iQID + '"onclick="Entries_Qry_form(' + "''" + ', this.name)" ><i class="f"></i></button>';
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
function Entries_Print() {
    let iQID = $('#labelQID').text();
    let ChartQID = $('#labelChart').text();
    let url = '/GLD-Entries/Entry_Print/' + ChartQID + '/' + iQID;
    window.open(url, '_blank');
}

function DeletEntrieAnalytical(Deleteargument) {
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

    var ChartQID = $('#inputhiddenChartQID').val();
    var EntryQID = $('#labelQID').text();
    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(EntryQID);//iQID
    argument.push(argu[0]);//AnalyticalQID
    argument.push(argu[1]);//AUnitQID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Analytical.asmx/iGld_Entry_Analytical_Del";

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
                $('#trEntryAnalytical_' + EntryQID).remove();
                Entry_Analytical_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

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
    if (faltyValue(AccountantQID))
        AccountantQID = '';
    else AccountantQID = jQuery('#selectAccountantsoption').val();
    argument.push(AccountantQID);//AccountantQID

    argument.push('');//ByAccountantQID

    argument.push('');//CurrencyQID
    let AccountQID = jQuery('#FilterByAccount').val();
    //if (AccountQID === 'Load')
    if (faltyValue(AccountQID))
        argument.push('');//AccountQID
    else
        argument.push(AccountQID);//AccountQID

    let AnalyticalsQID = jQuery('#selectAnalyticalsFilter').val();
    if (faltyValue(AnalyticalsQID))
        AnalyticalsQID = '';
    else
        AnalyticalsQID = jQuery('#selectAnalyticalsFilter').val();
    argument.push(AnalyticalsQID);//AnalyticalsQID

    let AnalyticalsUnitQID = $('#selectAnalyticalsUnitFilter').val();
    if (faltyValue(AnalyticalsUnitQID))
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

    if (!faltyValue(selectConfirmed)) {
        if (selectConfirmed === 'Confirm')
            where = 'IsConfirmed = 1';
        else if (selectConfirmed === 'Unconfirm')
            where = 'IsConfirmed = 0';
    }

    let Order = '';
    let selectsorting = $('#selectsorting  option:selected').val();
    if (!faltyValue(selectsorting)) {
        if (selectsorting === 'IUIDDESC')
            Order = 'Order by IUID DESC ';
        else if (selectsorting === 'IUIDASC')
            Order = 'Order by IUID ASC';
        else if (selectsorting === 'DateDESC')
            Order = 'Order by  Date DESC';
        else if (selectsorting === 'DateASC')
            Order = 'Order by Date ASC';
    };


    if (!faltyValue(currentDatefrom)) {
        if (where !== '')
            where += ' AND Date >= \'' + currentDatefrom + '\'';
        else
            where = 'Date >= \'' + currentDatefrom + '\'';
    }

    if (!faltyValue(currentDateTo)) {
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
    if (faltyValue(Keyword))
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
function Entries_DetailS_Qry(Deleteargument) {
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

    let ChartQID = argu[0];
    let EntryQID = argu[1];
    let DetailID = argu[2];

    $('#inputhiddenDetailID').val(DetailID);


    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(EntryQID);//EntryQID
    argument.push(DetailID);//DetailID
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
                alert('your entry detail has been moved to evaluation ');
                ShowEntriesDetailS(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}





function Exchange_Evaluations_Ins() {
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

    argument.push('');////iQID

    argument.push('test');//iUID
    argument.push('');//YearQID
    argument.push('');//PeriodQID
    argument.push('');//Date

    argument.push('');//Description 
    argument.push('');//ExchangeAccountQID

    let OriginEntryQID = $('#labelQID').text();
    argument.push(OriginEntryQID);//OriginEntryQID

    let OriginDetailID = $('#inputhiddenDetailID').val();//AccountQID
    argument.push(OriginDetailID);//OriginEntryQID

    var AccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(AccountantQID);//Value
    var isConfirmed = true
    argument.push(isConfirmed);//IsConfirmed
    argument.push('');//CurrencyQID
    argument.push('1');//Exchange

    let ExchangeRate = jQuery('#inputExchangeRate').val();
    argument.push(ExchangeRate); //iUID

    argument.push('');//AccountQID

    argument.push('');//AnalyticalQID

    argument.push('');//AUnitQID

    argument.push('');//BankAccountQID
    argument.push('');//NewEntryQID


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Exchange_Evaluations.asmx/iGld_Exchange_Evaluations_Sp_Ins";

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
                var message = JSON.parse(response.d);
                alert(message.iMessage, message.iClass, "#divDetailsForm", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });
}


function Entries_Detail_Credit_Ins() {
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
    argument.push('C');//Impact

    let AccountCreditQID = $('#selectAccountCredit  option:selected').val();//AccountQID
    if (faltyValue(AccountCreditQID)) {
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
    if (faltyValue(CurrencyCredit))
        argument.push('');
    else
        argument.push(CurrencyCredit);

    argument.push('');//Exchange

    let ExchangeValue = $('#inputExchangeValueCredit').val();
    argument.push(ExchangeValue);//ExchangeValue

    let AnalyticalQID = $('#selectCreditAnalyticals  option:selected').val();
    if (faltyValue(AnalyticalQID))
        argument.push('');
    else
        argument.push(AnalyticalQID);//AnalyticalQID 17

    let AUnitQID = $('#selectCreditAnalyticalUnits  option:selected').val();
    if (faltyValue(AUnitQID))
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
    if (faltyValue(Date))
        argument.push('');
    else
        argument.push(Date);

    let Description = $('#textareaDescriptionDetail').val();
    if (faltyValue(Description)) {
        let DescriptionEntries = $('#textareaDescription').val();
        argument.push(DescriptionEntries);
    }
    else
        argument.push(Description);//Description

    argument.push('');//SystemDescription

    argument.push('');//SourceDetailID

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
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divDetailsForm", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });
}






function Entries_Detail_value_update(param) {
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
    argument.push(ChartQID)

    let EntryQID = $('#labelQID').text();
    argument.push(EntryQID);////EntryQID
    argument.push(EntryQID);
    argument.push(param);//DetailID
    argument.push(param);//DetailID
    var AccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(AccountantQID);//AccountantQID 

    let ValueGG = $('#inputEntriesDetailValue').val();

    if (ValueGG <= 0) {
        alert("Please enter vaue greater than Zero(0).");
        $('#inputEntriesDetailValue').focus();
        return;
    }

    argument.push(ValueGG);//Value

    argument.push(ValueGG);//LocalValue
    argument.push(ValueGG);//ImpactValue
    argument.push(ValueGG);//ImpactLocalValue


    let Description = $('#textareaDescriptionDetail').val();
    if (faltyValue(Description)) {
        let DescriptionEntries = $('#textareaDescription').val();
        argument.push(DescriptionEntries);
    }
    else
        argument.push(Description);//Description
    argument.push('');//SystemDescription


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entry_Details_Sp_Upd_Value";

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
                GetEntriesform(response.d);
                Entries_Detail_Qry(ChartQID, EntryQID);
                //ClearAllfeilds_EntryDetail();
                // Entry_Analytical_Qry(arg);
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divDetailsForm", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });
}




function Entries_Detail_Debit_Ins() {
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
    argument.push('D');//Impact 8
    let AccountDebitQID = $('#selectAccountDebit').val();//AccountQID
    if (faltyValue(AccountDebitQID))
        argument.push('');
    else
        argument.push(AccountDebitQID); //9

    let ValueGG = $('#inputEntriesDetailValue').val();
    argument.push(ValueGG);//Value //10

    argument.push('');//LocalValue 11
    argument.push('');//ImpactValue 12
    argument.push('');//ImpactLocalValue 13

    let CurrencyDebit = $('#selectCurrencyDebit  option:selected').val();//CurrencyQID
    if (faltyValue(CurrencyDebit))
        argument.push('');
    else
        argument.push(CurrencyDebit); //14

    argument.push('');//Exchange //15

    let ExchangeValue = $('#inputExchangeValueDebit').val();
    argument.push(ExchangeValue);//ExchangeValue 16

    let AnalyticalQID = $('#selectDebitAnalyticals  option:selected').val();
    if (faltyValue(AnalyticalQID))
        argument.push('');
    else
        argument.push(AnalyticalQID);//AnalyticalQID 17

    let AUnitQID = $('#selectDebitAnalyticalUnits  option:selected').val();
    if (faltyValue(AUnitQID))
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
    if (faltyValue(Date))
        argument.push('');
    else
        argument.push(Date); // 25

    let Description = $('#textareaDescriptionDetail').val();
    if (faltyValue(Description)) {
        let DescriptionEntries = $('#textareaDescription').val();
        argument.push(DescriptionEntries);
    }
    else
        argument.push(Description);//Description 26

    argument.push('');//SystemDescription 27

    argument.push('');//SourceDetailID 28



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
                var message = JSON.parse(response.d);
                alert(message.iMessage, message.iClass, "#divDetailsForm", "before");
                ShowEntriesDetail(response.d);
                ClearAllfeilds_EntryDetail();
                Entries_Qry_form_AfterinsertDetail();

            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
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
        var ChartQID = row["ChartQID"];
        var EntryQID = row["EntryQID"];
        var AnalyticalQID = row["AnalyticalQID"];
        var AUnitQID = row["AUnitQID"];
        //var Date = row["Date"];
        var AnalyticalName = row["AnalyticalQID_Name"];
        var AUnitName = row["AUnitQID_Name"];

        htmlrow += '<tr style="color:#9933ff" id="trEntryAnalytical_' + EntryQID + '">';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' + AnalyticalName + '</td>';
        htmlrow += '<td>' + AUnitName + '</td>';
        htmlrow += '<td class="text-center">';
        //table row Controls
        htmlrow += '<button type="button" name="' + AnalyticalQID + ';' + AUnitQID + '" onclick="DeletEntrieAnalytical(this.name)" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" ><i class="ti-trash"></i></button>';
        //end table row
        htmlrow += '</td>';
        htmlrow += '</tr>';

    }

    jQuery('#tbodyEntriesAnalytical').html(htmlrow);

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
    jQuery('#textareaDescriptionDetail').html(Description);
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
        $("#divDetailsForm").addClass(["d-none"]);
    }
    else if (IsConfirmeds === "False" && checkAccountantQID === ByAccountantQID && checkAccountantQID === AccountantQID) {
        jQuery('#buttonDeleteForm').prop('disabled', false);
        jQuery('#buttonSaveandNewForm').prop('disabled', false);
        jQuery('#buttonSaveForm').prop('disabled', false);
        jQuery('#buttonConfirmForm').prop('disabled', false);
        jQuery('#savedetail').prop('disabled', false);
        jQuery('#saveEntryAnalytical').prop('disabled', false);
        $("#divDetailsForm").removeClass(["d-none"]);
    }
    else if (IsConfirmeds === "False" && checkAccountantQID !== ByAccountantQID && checkAccountantQID !== AccountantQID) {
        jQuery('#buttonDeleteForm').prop('disabled', true);
        jQuery('#buttonSaveandNewForm').prop('disabled', true);
        jQuery('#buttonSaveForm').prop('disabled', true);
        jQuery('#buttonConfirmForm').prop('disabled', false);
        jQuery('#savedetail').prop('disabled', true);
        jQuery('#saveEntryAnalytical').prop('disabled', true);
        $("#divDetailsForm").addClass(["d-none"]);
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
                    ClearAllfeilds();
                    ClearAllfeilds_EntryDetail();
                    $('#exampleModal').modal('hide');
                    Entries_Qry();
                    var message = JSON.parse(response.d);
                    AlertDissmissalText(message.iMessage, message.iClass, "#divEntries", "before");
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
function Entries_PrintInForm() {
    let iQID = $('#labelQID').text();
    let ChartQID = $('#labelChart').text();
    let url = '/GLD-FT/Receipt_in_out/' + ChartQID + '/' + iQID;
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

function ShowFesicalYear(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    if (rows.iPeriod.length > 0) {
        let row = rows.iPeriod[0];
        let Name = row.Name;
        jQuery('#fiscalyear').html(Name);
    }
}

function ShowFesicalPeriods(result) {


    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    if (rows.iPeriod.length > 0) {
        var row = rows.iYEAR[0];
        var name = row.Name;

        jQuery('#fiscalperiods').html(name);
    }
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
        var AnalyticalQID_Name = row["AnalyticalQID_Name"];
        var AUnitQID_Name = row["AUnitQID_Name"];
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
        htmlrow += '<td>' +
            `<div class="row">
                       <div class="col-12">
                           <span>Analytical: ${AnalyticalQID_Name}</span>
                       </div>
                        <div class="col-12">
                             <span>Analytical Unit: ${AUnitQID_Name}</span>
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

            htmlrow += '<td><button  type="button"  class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + DetailID + '" onclick="Entries_Detail_value_update(this.name); "><i class="ti-pencil-alt"></i></button>';
            htmlrow += '<button type="button" name="' + ChartQID + ';' + EntryQID + ';' + DetailID + '" onclick="DeletEntrieDetail(this.name)" class="bi bi-currency-dollar" ><i class="ti-trash"></i></button></td>';




        }
        else {
            htmlrow += '<td><button type="button" name="' + ChartQID + ';' + EntryQID + ';' + DetailID + '"  onclick="Entries_DetailS_Qry(this.name)" ><img src="/iResources/assets/images/currency.png" width="30" height="30"></img></button></td>';

        }
        htmlrow += '</tr>';

    }

    jQuery('#tbodyEntries_detail').html(htmlrow);

}


function ShowEntriesDetailS(result) {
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
        var AnalyticalQID_Name = row["AnalyticalQID_Name"];
        var AUnitQID_Name = row["AUnitQID_Name"];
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
        htmlrow += '<td>' +
            `<div class="row">
                       <div class="col-12">
                           <span>Analytical: ${AnalyticalQID_Name}</span>
                       </div>
                        <div class="col-12">
                             <span>Analytical Unit: ${AUnitQID_Name}</span>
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

        htmlrow += '</tr>';

    }

    jQuery('#tbodyEntries_detailS').html(htmlrow);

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

    var EntryQID = row.EntryQID;
    $('#inputhiddeniQID').val(EntryQID);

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
    jQuery('#selectCurrancy').val('').trigger('change');
    jQuery('#labelyear').html('');
    jQuery('#labelperiod').html('');
    jQuery('#labelisClosed').html('');
    jQuery('#textareaDescription').val('');
    jQuery('#selectAccount').val('').trigger('change');
    jQuery('#selectAnalyticalUnits').val('').trigger('change');
    jQuery('#selectAnalyticals').val('').trigger('change');
    jQuery('#selectBank').val('').trigger('change');
    jQuery('#selectClass').val('').trigger('change');
    jQuery('#selectCategory').val('').trigger('change');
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
    jQuery('#selectAccountDebit').val('').trigger('change');
    jQuery('#selectAccountCredit').val('').trigger('change');

    jQuery('#selectDebitAnalyticals').val('').trigger('change');
    jQuery('#selectDebitAnalyticalUnits').val('').trigger('change');
    jQuery('#selectCreditAnalyticals').val('').trigger('change');
    jQuery('#selectCreditAnalyticalUnits').val('').trigger('change');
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
    $("#divDetailsForm").removeClass(["d-none"]);

}

function ClearAllfeilds_EntryDetail() {
    jQuery('#textareaDescriptionDetail').val('');
    jQuery('#inputExchangeValueCredit').val(1);
    jQuery('#inputExchangeValueDebit').val(1);
    jQuery('#selectCurrencyDebit').val('').trigger('change');
    jQuery('#selectCurrencyCredit').val('').trigger('change');
    Currencies_Qry();
}

function clearDebitAccount() {
    jQuery('#inputExchangeValueDebit').val(1);
    jQuery('#selectCurrencyDebit').val('').trigger('change');
    jQuery('#selectAccountDebit').val('').trigger('change');
    jQuery('#selectDebitAnalyticals').val('').trigger('change');
    jQuery('#selectDebitAnalyticalUnits').val('').trigger('change');
}

function clearCreditAccount() {
    jQuery('#inputExchangeValueCredit').val(1);
    jQuery('#selectCurrencyCredit').val('').trigger('change');
    jQuery('#selectAccountCredit').val('').trigger('change');
    jQuery('#selectCreditAnalyticals').val('').trigger('change');
    jQuery('#selectCreditAnalyticalUnits').val('').trigger('change');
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

    argument.push('');////NewQID

    var AccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(AccountantQID);////AccountantQID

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

function Entries_Copy() {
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

    argument.push('');////iQID

    var AccountantQID = $('#inputhiddenAccountantsQID').val();
    argument.push(AccountantQID);////AccountantQID


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Sp_Copy";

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
function UploadCSVFile() {
    var cred = JSON.parse($('#inputhiddenCredential').val());
    var fileInput = document.getElementById("archiveFiles");
    let chartQID = $('#inputhiddenChartQID').val();

    if (fileInput.files.length === 0) {
        alert("Please select a CSV file");
        return;
    }

    var reader = new FileReader();
    reader.onload = function (e) {
        var base64File = e.target.result.split(',')[1]; // خذ Base64 بس

        var payload = JSON.stringify({
            Credential: [cred.h, cred.m, cred.u],   // 👈 Array زي ما السيرفر متوقع
            ChartQID: chartQID,
            FileName: fileInput.files[0].name,
            FileData: base64File
        });

        $.ajax({
            type: "POST",
            url: "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Import_Log_FromCSV",
            data: payload,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            success: function (response) {
                var data = JSON.parse(response.d);
                if (data.iData) {
                    let report = "Import Results:\n";
                    data.iData.forEach(r => {
                        let msg = r.DbMessage || r.ErrorMessage;
                        report += "Row " + r.Row + ": " + r.Status + " - " + msg + "\n";
                    });
                    $('#inputhiddenIQID').val(data.iQID);
                    // افتح نافذة جديدة وحط المحتوى في textarea عشان يقدر ينسخه
                    var win = window.open("", "ImportReport", "width=600,height=400,scrollbars=yes");
                    win.document.write("<textarea style='width:100%;height:100%'>" + report + "</textarea>");
                    // win.document.close(); 
                } else {
                    alert(data.iMessage);
                }
                openImportLog();
                //if (data.iData) {
                //    let report = "Import Results:\n";
                //    data.iData.forEach(r => {
                //        let msg = r.DbMessage || r.ErrorMessage;
                //        report += "Row " + r.Row + ": " + r.Status + " - " + msg + "\n";
                //    });
                //    alert(report);
                //} else {
                //    alert(data.iMessage);
                //}
            },
            error: function (err) {
                console.error(err);
                alert("Error importing file");
                if (err.responseJSON && err.responseJSON.Message) {
                    AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                }
            }
        });
    };

    reader.readAsDataURL(fileInput.files[0]);
}




function UploadCSVFileSingel() {
    var cred = JSON.parse($('#inputhiddenCredential').val());
    var fileInput = document.getElementById("archiveFiles1");
    let chartQID = $('#inputhiddenChartQID').val();

    if (fileInput.files.length === 0) {
        alert("Please select a CSV file");
        return;
    }

    var reader = new FileReader();
    reader.onload = function (e) {
        var base64File = e.target.result.split(',')[1]; // خذ Base64 بس

        var payload = JSON.stringify({
            Credential: [cred.h, cred.m, cred.u],   // 👈 Array زي ما السيرفر متوقع
            ChartQID: chartQID,
            FileName: fileInput.files[0].name,
            FileData: base64File
        });

        $.ajax({
            type: "POST",
            url: "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Import_Log_FromCSV_Singel",
            data: payload,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            success: function (response) {
                //var data = JSON.parse(response.d);

                //if (data.iData) {
                //    let report = "Import Results:\n";
                //    data.iData.forEach(r => {
                //        let msg = r.DbMessage || r.ErrorMessage;
                //        report += "Row " + r.Row + ": " + r.Status + " - " + msg + "\n";
                //    });
                //    alert(report);
                //} else {
                //    alert(data.iMessage);
                //}
                var data = JSON.parse(response.d);

                if (data.iData) {
                    let report = "Import Results:\n";
                    data.iData.forEach(r => {
                        let msg = r.DbMessage || r.ErrorMessage;
                        report += "Row " + r.Row + ": " + r.Status + " - " + msg + "\n";
                    });

                    $('#inputhiddenIQID').val(data.iQID);

                    // افتح نافذة جديدة وحط المحتوى في textarea عشان يقدر ينسخه
                    var win = window.open("", "ImportReport", "width=600,height=400,scrollbars=yes");
                    win.document.write("<textarea style='width:100%;height:100%'>" + report + "</textarea>");
                    // win.document.close(); 
                } else {
                    alert(data.iMessage);
                }

                openImportLog();
            },
            error: function (err) {
                console.error(err);
                alert("Error importing file");
                if (err.responseJSON && err.responseJSON.Message) {
                    AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                }
            }
        });
    };

    reader.readAsDataURL(fileInput.files[0]);
}

function closeImportLog() {
    const modal = document.getElementById('importLogModal');
    modal.classList.remove('show');
}


function Entries_Import_Log_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    iQID = $('#inputhiddenIQID').val();
    var argument = [];
    argument.push('');//ChartQID   
    argument.push(iQID);//iQID
    argument.push('');//SID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Import_Log_Sp_Qry";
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
                ShowEntries_Import_Log(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divActivities", "before");
            }
        });

}
function ShowEntries_Import_Log(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#importLogTbody').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divActivities", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var FileName = row["FileName"];
        var SID = row["SID"];
        var AccountDr = row["AccountDr"];
        var AccountDrName = row["AccountDrName"];
        var AnalyticalDr = row["AnalyticalDr"];
        var AUnitDr = row["AUnitDr"];
        var CurrencyDr = row["CurrencyDr"];
        var ValueDr = row["ValueDr"];
        var AccountCr = row["AccountCr"];
        var AccountCrName = row["AccountCrName"];
        var AnalyticalCr = row["AnalyticalCr"];
        var AUnitCr = row["AUnitCr"];
        var ValueCr = row["ValueCr"];
        var Date2 = row["Date"];
        var Note = row["Note"];
        var Name = row["Name"];
        var Description = row["Description"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + SID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + AccountDr + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + AnalyticalDr + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + AUnitDr + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + ValueDr + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + AccountCr + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + AnalyticalCr + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + AUnitCr + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + ValueCr + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Date2 + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Note + '</td>';
        rowdetails += '<td class="text-center">';
        ////table row Controls
        //rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Activties_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        //rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Activties_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        ////end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#importLogTbody').append(rowdetails);

}
