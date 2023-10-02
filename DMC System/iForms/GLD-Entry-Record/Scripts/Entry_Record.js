jQuery(window).ready(
    function () {
        $('#tableEntry_Record').DataTable();
        InitEntry_Record();
    }
);

function InitEntry_Record() {

    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#divEntry_Record");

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
                $("#loadCharts").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEntry_Record", "before");
            }
        });
}

function getChart(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntry_Record", "before");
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
    Entry_Record_QryChartQID(iQID);
}

function Entry_Record_QryChartQID(ChartQID) {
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
    argument.push(ChartQID);//ChartQID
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

    argument.push('');//BankAccountQID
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
        srv = "/iServices/Core/Gld/Entry_Record.asmx/iGld_Entry_Record_Qry";
    }
    //else {
    //    srv = "/iServices/Core/Gld/Entry_Record.asmx/iGld_Entry_Record_closed_Qry";
    //}


    ShowProgressSmall("#divtableEntry_Record");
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
                ShowEntry_Record(response.d);
                $('#inputhiddenChartQID').val(ChartQID);
                $('#inputhiddenAnalyticalsQID').val(AnalyticalsQID);
                $('#inputhiddenAnalyticalsUnitQID').val(AnalyticalsUnitQID);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntry_Record", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}


function Entry_Record_Print() {
    let iQID = $('#labelQID').text();
    let ChartQID = $('#labelChart').text();
    let url = '/GLD-Entry-Record/Entry_Record_Print/' + iQID + '/' + ChartQID;
    window.open(url, '_blank');
}


//Qry
function Entry_Record_Qry() {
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
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID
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

    argument.push('');//BankAccountQID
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
        srv = "/iServices/Core/Gld/Entry_Record.asmx/iGld_Entry_Record_Qry";
    }
    //else {
    //    srv = "/iServices/Core/Gld/Entry_Record.asmx/iGld_Entry_Record_closed_Qry";
    //}


    ShowProgressSmall("#divtableEntry_Record");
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
                ShowEntry_Record(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntry_Record", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function Entry_Record_Details_Qry(RecordQID, ChartQID) {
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
    argument.push(RecordQID);//RecordQID
    argument.push('');//SID
    argument.push(ChartQID);//ChartQID
    argument.push('');//YearQID
    argument.push('');//PeriodQID
    argument.push('');//AccountQID
    argument.push('');//CurrencyQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//BankAccountQID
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
        srv = "/iServices/Core/Gld/Entry_Record_Details.asmx/iGld_Entry_Record_Details_Qry";
    }
    //else {
    //    srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Closed_Qry";
    //}


    ShowProgressSmall("#divEntry_Record_detail");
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

                ShowEntry_RecordDetail(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntry_Record", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function Entry_Record_Analytical_Qry(arg) {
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
    var RecordQID = argu[0];
    var ChartQID = argu[1];

    var argument = [];
    argument.push(RecordQID);//RecordQID
    argument.push('');//SID
    argument.push(ChartQID);//ChartQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Record_Analytical.asmx/iGld_Entry_Record_Analytical_Qry";
    ShowProgressSmall("#divEntry_Record_detail");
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

                ShowEntry_RecordAnalytical(response.d);
                jQuery('#divShowProgress').remove();

            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntry_Record", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function ShowEntry_RecordAnalytical(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntry_Record", "before");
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
       
        //end table row
        htmlrow += '</td>';
        htmlrow += '</tr>';

    }

    jQuery('#tbodyEntry_RecordAnalytical').html(htmlrow);

}


//Get By ID

function Entry_Record_Qry_form(event, arg) {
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
        var iQID = argu[0];
        var ChartQID = argu[1];
    }
    else {
        ChartQID = $('#inputhiddenChartQID').val();
        iQID = $('#labelQID').text();
    }

    var argument = [];
    argument.push(iQID);//iQID
    argument.push(ChartQID);//ChartQID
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
        srv = "/iServices/Core/Gld/Entry_Record.asmx/iGld_Entry_Record_Qry";
    }
    else {
        srv = "/iServices/Core/Gld/Entry_Record.asmx/iGld_Entry_Record_closed_Qry";
    }


    //var srv = "/iServices/Core/Gld/Entry_Record.asmx/iGld_Entry_Record_Qry";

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
                GetEntry_Recordform(response.d);
                Entry_Record_Details_Qry(iQID, ChartQID);
                Entry_Record_Analytical_Qry(arg);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntry_Record", "before");
            }
        });

}

function GetEntry_Recordform(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntry_Record", "before");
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

   

    $('#inputReferenceModule').val(ReferenceModule);
    $('#inputReferenceID').val(ReferenceID);
    $('#inputReferenceDate').val(ReferenceDate);
}

//Print
    function Entry_Record_PrintInForm() {
    let iQID = $('#labelQID').text();
    let ChartQID = $('#labelChart').text();
    let url = '/GLD-FT/Receipt_in_out/' + iQID + '/' + ChartQID;
    window.open(url, '_blank');
}

function ShowFesicalYear(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntry_Record", "before");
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
        AlertDissmissalText(msg, cls, "#divEntry_Record", "before");
        return;
    }
    if (rows.iPeriod.length > 0) {
        var row = rows.iYEAR[0];
        var name = row.Name;

        jQuery('#fiscalperiods').html(name);
    }
}

function ShowEntry_Record(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;


    jQuery('#tableEntry_Record tbody').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntry_Record", "before");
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
                htmlrow += '<button type="button" data-toggle="modal" data-target="#exampleModal" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + ';' + ChartQID + '"onclick="Entry_Record_Qry_form(' + "''" + ', this.name)" ><i class="ti-pencil-alt"></i></button>';
                
                htmlrow += '<button type="button" name="' + iQID + ';' + ChartQID + ';' + TotalDebit + ';' + TotalCredit + ';' + ValueDiff + '"  onclick="Entry_Record_Confirm_Grid(this.name)" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name=" style="top:5px; border-radius:5px"><i class="fas fa-check"></i></button>';
                htmlrow += '<a href="/GLD-Entry-Record/Entry_Record_Print/' + iQID+ '/' + ChartQID + '" target="_blank" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2"><i class="icon-printer"></i></a>';
                htmlrow += '</td>';
            }
            else {
                htmlrow += '<td>';
                htmlrow += '<button type="button" data-toggle="modal" data-target="#exampleModal" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + ';' + ChartQID + '"onclick="Entry_Record_Qry_form(' + "''" + ', this.name)" ><i class="ti-pencil-alt"></i></button>';
                htmlrow += '<a href="/GLD-Entry-Record/Entry_Record_Print/' + iQID+ '/' + ChartQID + '" target="_blank" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2"><i class="icon-printer"></i></a>';
                htmlrow += '</td>';
            }
        }
        else {
            htmlrow += '<td>';
            htmlrow += '<button type="button" data-toggle="modal" data-target="#exampleModal" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + ';' + ChartQID + '"onclick="Entry_Record_Qry_form(' + "''" + ', this.name)" ><i class="ti-pencil-alt"></i></button>';
            htmlrow += '<a href="/GLD-Entry-Record/Entry_Record_Print/' + iQID+ '/' + ChartQID + '" target="_blank" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" ><i class="icon-printer"></i></a>';
            htmlrow += '</td>';
        }

        htmlrow += '</tr>';

    }

    jQuery('#tableEntry_Record tbody').html(htmlrow);
    jQuery('#atotalnumberTable').html(NumberOfTable);
    jQuery('#atotalnumbersearch').html(NumberOfsearch);
    jQuery('#spantotalnumberGrid').html(NumberOfGrid);
    jQuery('#h4AccountName').html(AccountName);

}

function ShowEntry_RecordDetail(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntry_Record", "before");
        return;
    }


    var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var RecordQID = row["RecordQID"];
        var SID = row["SID"];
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
            
        }
        else {
            htmlrow += '<td></td>';
        }
        htmlrow += '</tr>';

    }

    jQuery('#tbodyEntry_Record_detail').html(htmlrow);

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
    jQuery('#inputEntry_RecordDetailValue').val('');
    jQuery('#textareaDescriptionDetail').text('');
    jQuery('#tbodyEntry_Record_detail').html('');
    jQuery('#tbodyEntry_RecordAnalytical').html('');
    jQuery('#inputEntry_RecordDetailValue').val('0');
    jQuery('#textareaDescriptionDetail').val('');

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

