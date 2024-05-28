jQuery(window).ready(
    function () {
        InitEntries();

        $("#selectAnalyticals").change(function () {
            let AnalyticalQID = $('#selectAnalyticals  option:selected').val();//AnalyticalQID
            if (AnalyticalQID === null || AnalyticalQID === "undefined" || AnalyticalQID === "Select") {
                $('#selectAnalyticalUnits').prop('disabled', true);
            }
            else {
                $('#selectAnalyticalUnits').prop('disabled', false);
            }
            Analytical_Units_Qry(AnalyticalQID);
        });
    }
);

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
                Account_Qry();
                //Accountants_Check_Qry();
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
        UpdateChart(ChartName, iQID);
    }
}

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
        let chartUpd = "UpdateChart('" + ChartName + "', this.name);";
        chartData += '<div class="col-md-6 p-2">\n';
        chartData += '<button type="button" name="' + iQID + '" class="btn waves-effect waves-light btn-block btn-outline-dark" data-dismiss="modal" aria-hidden="true" onclick="' + chartUpd + '">' + ChartName + '</button>\n';
        chartData += '</div>\n';
    }
    jQuery('#chartOptions').append(chartData);
}


/////////////Event///////////////
function OnChange_Accounts() {
    ShowProgressSmall("#selectBankAccount");
    Currencies_Qry();
    ClearAllfeilds();
}

function OnClick_Add() {
    let valueDiff = parseFloat($('#labelDiff').val());
    let value = parseFloat($('#inputTreasuryValue').val());
    let ClosingValue = $('#labelClosingValue').val();
    let valueplus = valueDiff + value;
    let inout = $("input[name='inlineTreasuryOptions']:checked").val();

    if (value <= 0) {
        alert('Cann\'t insert zero value.');
        return;
    }

    let includeAnalytical = $("#checkboxApplyAnalyticalEntry").is(':checked');
    let AnalyticalQID = $('#selectAnalyticals').val();
    let AnalyticalUnlitsQID = $('#selectAnalyticalUnits').val();
    if (includeAnalytical && !faltyValue(AnalyticalQID) && faltyValue(AnalyticalUnlitsQID)) {
        AlertDissmissalText("Analytical Unlits Is Required ", "Warning", "#divSaveAnalytical", "after");
        return;
    }


    if (inout === 'C' && valueplus > ClosingValue)
    {
        alert('There is not enough balance.');
        return;
    }
    else
        Entries_Update();

    Entries_Detail_Ins();
    RegisterTransactions_Update();
}

/////////////Qry///////////////
function Accountnts_Check_Qry() {
    jQuery('#divMessage').remove();
    ShowProgressSmall("#divShowProgress");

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
    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Accountants.asmx/iGld_Accountants_Qry";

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
                GetAccountnts(response.d);

                initCurrentChart();
                jQuery('#divShowProgress').remove();

            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function Fiscal_Year_Period_TrialBalance_Qry() {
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
    argument.push('');//YearQID
    argument.push('');//PeriodQID
    argument.push('');//DetailID

    let AccountQID = $('#selectBankAccount option:selected').val();//AccountQID
    if (faltyValue(AccountQID)) {
        return;
    }
    argument.push(AccountQID);

    let CurrencyQID = $('#selectCurrency option:selected').val();
    if (faltyValue(CurrencyQID)) {
        return;
    }
    argument.push(CurrencyQID);//CurrencyQID


    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//BankAccountQID
    argument.push('TOP 1');//Top
    argument.push('cast(getdate() as date) Between fromDate and ToDate');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Fiscal_Year_Period_TrialBalance.asmx/iGld_Fiscal_Year_Period_TrialBalance_Qry";
    ShowProgressSmall("#divTrial_export");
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
                ShowFiscal_Year_Period_TrialBalance(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}

function RegisterTransactionsCheck_Qry() {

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
    
    let AccountQID = $('#selectBankAccount  option:selected').val();//AccountQID

    if (faltyValue(AccountQID) || AccountQID === 'Select') {
        ClearAllfeilds();
        return;
    }
    else
        argument.push(AccountQID);

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Register_Transactions.asmx/Check";
    ShowProgressSmall("#selectBankAccount");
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
                ShowRegisterTransactionsCheck(response.d);
                ShowRegisterTransactions(response.d);
                Entries_Qry();
                Fiscal_Year_Period_TrialBalance_Qry();
                ClearAllfeilds();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}
function Entries_Detail_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    let arg = $('#inputhiddenTreasuryiQID').val();
    let argu = arg.split(';');
    let ChartQID = argu[0];
    let iQID = argu[1];

    if (faltyValue(iQID)) {
        jQuery('#tbodyEntries_detail_Treasury').html('');
        return;
    }

    let iUID = argu[2];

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
    argument.push('');//Order
    
    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Qry";
    ShowProgressSmall("#divEntries_detail_Treasury");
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
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}

function Entries_Print() {
    let EntryQID = $('#inputhiddenTreasuryEntryQID').val();
    let ChartQID = $('#inputhiddenChartQID').val();
    let url = '/GLD-Entries/Entry_Print/' + ChartQID + '/' + EntryQID;
     window.open(url, '_blank');
}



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

    let arg = $('#inputhiddenTreasuryiQID').val();
    let argu = arg.split(';');
    let ChartQID = argu[0];
    let iQID = argu[1];
    let iUID = argu[2];

    $('#inputhiddenTreasuryEntryQID').val(iQID);

    if (faltyValue(iQID) || faltyValue(ChartQID)) {
        return;
    }

    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//iQID
    argument.push('');//YearQID
    argument.push('');//PeriodQID
    argument.push('');//AccountantQID
    argument.push('');//AccountantQID
    argument.push('');//CurrencyQID
    argument.push('');//AccountQID
    argument.push('');//AnalyticalsQID
    argument.push('');//AUnitQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//argumentyear
    argument.push('');//argumentperiods

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Qry";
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
                Entries_Detail_Qry();
                Entry_Analytical_Qry();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}
function Transactions_Finish() {

    let valueDiff = parseFloat($('#labelDiff').val());
    let value = parseFloat($('#inputTreasuryValue').val());
    let ClosingValue = $('#labelClosingValue').val();
    let valueplus = valueDiff + value;
    let inout = $("input[name='inlineTreasuryOptions']:checked").val();

    if (inout === 'C' && valueplus > ClosingValue) {
        alert('There is not enough balance.');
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

    let arg = $('#inputhiddenTreasuryiQID').val();
    let argu = arg.split(';');
    let ChartQID = argu[0];
    let iQID = argu[1];
    let iUID = argu[2];

    let TreasuryEntryQID = $('#inputhiddenTreasuryEntryQID').val();

        var argument = [];
        argument.push(ChartQID);////ChartQID
    argument.push(TreasuryEntryQID);////iQID
        argument.push('');////iEntry
        argument.push('');////iEntryTime
        argument.push('');////iEntrySystem
        argument.push('');////iEntryDevice
        let data = { Credential: arr, Data: argument };
        let datastr = JSON.stringify(data);
        let srv = "/iServices/Core/Gld/Register_Transactions.asmx/iGld_Register_Transactions_Finish";
    
        $.ajax(
            {
                type: "POST",
                url: srv,
                data: datastr,
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                //async: "true",
                //cache: "false",
                success: function (response)
                {
                    
                    $('#inputhiddenTreasuryiQID').val($('#inputhiddenChartQID').val());
                    var message = JSON.parse(response.d);
                    alert(message.iMessage, "Success", "#divPreloader", "after");
                    window.open('/GLD-FT/Receipt_in_out/' + ChartQID + '/' + iQID, '_blank');
                    FinishCheck_Qry();
                    ClearAllfeilds();
                    jQuery('#labelEIUID').val('');

                },
                error: function (response, status, err) {
                    AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                }
            });

    }
function Entries_Analytical_Save() {

    let arg = $('#inputhiddenTreasuryiQID').val();
    let argu = arg.split(';');
    let ChartQID = argu[0];
    let iQID = argu[1];
    let iUID = argu[2];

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

    let AnalyticalQID = $('#selectAnalyticals  option:selected').val();//AnalyticalQID
    let AUnitQID = $('#selectAnalyticalUnits  option:selected').val();//AUnitQID
    if (!faltyValue(AnalyticalQID) && faltyValue(AUnitQID)) {
        AlertDissmissalText("Analytical Unlits Is Required ", "Warning", "#divSaveAnalytical", "after");
        return;
    }



    argument.push(ChartQID);////ChartQID
    argument.push(iQID);////EntryQID

    if (faltyValue(AnalyticalQID))
        argument.push('');
    else
        argument.push(AnalyticalQID);// AnalyticalQID


    if (faltyValue(AUnitQID))
        argument.push('');
    else
        argument.push(AUnitQID);

    let AccountentsiQID = $('#inputhiddenAccountents').val();
    argument.push(AccountentsiQID);//AccountantQID
    argument.push('');//iEntry
    argument.push('');//iEntryTime
    argument.push('');//iEntrySystem
    argument.push('');//iEntryDevice

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Entry_Analytical.asmx/iGld_Entry_Analytical_Ins";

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
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function Entry_Analytical_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);
    let arg = $('#inputhiddenTreasuryiQID').val();
    let argu = arg.split(';');
    let ChartQID = argu[0];
    let iQID = argu[1];

    if (faltyValue(iQID)) {
        jQuery('#tbodyEntriesAnalytical').html('');
        return;
    }


    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//EntryQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Entry_Analytical.asmx/iGld_Entry_Analytical_Qry";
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
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}



/////////////view///////////////
function ShowRegisterTransactions(result) {
    var rows = jQuery.parseJSON(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    var row = rows.iData[0];

    let ChartQID = row.ChartQID;
    let iQID = row.iQID;
    let iUID = row.iUID;

    let iAccountQID = row.iAccountQID;
    let Date = row.iEntryTime;
    let EntryUID = row.EntryUID


    var IsFinished = row.IsFinished;


    $('#fileUploadContianer').html('');
    let path = window.location.href.split('/');
    let _Module = path[path.lengeth - 2] + '-' + path[path.length - 1];
    let cred = jQuery('#inputhiddenCredential').val().replaceAll('"', "|");

    let uploadIfame = `<iframe src="/iComponents/File_Upload?parmams=ReferenceID:|${iUID}|,ReferenceModule:|${_Module}|,SourceQID1:|${ChartQID}|,SourceQID2:|${iQID}|,SourceQID3:null,SourceSID:null,SourceID:null,iAccountQID:|${iAccountQID}|&cred=${cred}&ReferenceDate=${Date}"
                            width="100%" height="750px"
                        ></iframe>`;
    $('#fileUploadContianer').append(uploadIfame);

    jQuery('#labelIUID').val(iUID);
    jQuery('#labelEIUID').val(EntryUID);
    $('#inputhiddenTreasuryiQID').val('' + ChartQID + ';' + iQID + ';' + iUID + '');
}
function ShowRegisterTransactionsCheck(result) {

    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    var row = rows.iData[0];
    if (row === undefined || row === "undefined" || row === null || row === "") {
        Entries_Insert();
    }
    else {
        let ChartQID = row.ChartQID;
        let iQID = row.iQID;
        let iUID = row.iUID;
        let EntryUID=row.EntryUID
        var IsFinished = row.IsFinished;
        jQuery('#labelIUID').val(iUID);
        jQuery('#labelEIUID').val(EntryUID);

        $('#inputhiddenTreasuryiQID').val('' + ChartQID + ';' + iQID + ';' + iUID + '');
    }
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
        htmlrow += '<td>' + ('<button type="button" name="' + ChartQID + ';' + EntryQID + ';' + DetailID + '" onclick="DeletEntrieDetail(this.name)" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" ><i class="ti-trash"></i></button>') + '</td>';


        //htmlrow += '<td>' + ExchangeValue + '</td>';



        if (IsConfirmedD === "False" && (checkAccountantQID === ByAccountantQID || checkAccountantQID === AccountantQID)) {
            htmlrow += '<td><button type="button" name="' + ChartQID + ';' + EntryQID + ';' + DetailID + '" onclick="DeletEntrieDetail(this.name)" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" ><i class="ti-trash"></i></button></td>';
        }
        else {
            htmlrow += '<td></td>';
        }
        htmlrow += '</tr>';

    }

    jQuery('#tbodyEntries_detail_Treasury').html(htmlrow);

}
function ShowFiscal_Year_Period_TrialBalance(result) {
    var rows = jQuery.parseJSON(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (rows.iData.length === 0) {
        $('#labelOpeningValue').val('0.0');
        $('#labelOpeningLocalValue').val('0.0');
        $('#labelDebitValue').val('0.0');
        $('#labelDebitLocalValue').val('0.0');
        $('#labelCreditValue').val('0.0');
        $('#labelCreditLocalValue').val('0.0');
        $('#labelClosingValue').val('0.0');
        $('#labelClosingLocalValue').val('0.0');
        return;
    };

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    var row = rows.iData[0];


    let ChartQID = row.ChartQID;
    let YearQID = row.YearQID;
    let PeriodQID = row.PeriodQID;
    let DetailID = row.DetailID;
    let FromDate = row.FromDate;
    let ToDate = row.ToDate;
    let AccountQID = row.AccountQID;
    let CurrencyQID = row.CurrencyQID;
    let AnalyticalQID = row.AnalyticalQID;
    let AUnitQID = row.AUnitQID;
    let BankAccountQID = row.BankAccountQID;
    let OpeningImpact = row.OpeningImpact;
    let OpeningValue = row.OpeningValue;
    let OpeningLocalValue = row.OpeningLocalValue;
    let OpeningExchange = row.OpeningExchange;
    let OpeningExchangeValue = row.OpeningExchangeValue;
    let DebitValue = row.DebitValue;
    let DebitLocalValue = row.DebitLocalValue;
    let AvgDebitExchangeValue = row.AvgDebitExchangeValue;
    let CreditValue = row.CreditValue;
    let CreditLocalValue = row.CreditLocalValue;
    let AvgCreditExchangeValue = row.AvgCreditExchangeValue;
    let ClosingImpact = row.ClosingImpact;
    let ClosingValue = row.ClosingValue;
    let ClosingLocalImpact = row.ClosingLocalImpact;
    let ClosingLocalValue = row.ClosingLocalValue;
    let IsClosed = row.IsClosed;
    let IsActivated = row.IsActivated;
    let iAccountQID = row.iAccountQID;
    let iEntry = row.iEntry;
    let iEntryTime = row.iEntryTime;
    let iEntrySystem = row.iEntrySystem;
    let iEntryDevice = row.iEntryDevice;
    let iModify = row.iModify;
    let iModifyTime = row.iModifyTime;
    let iModifySystem = row.iModifySystem;
    let iModifyDevice = row.iModifyDevice;
    let iLangOpeningImpact = row.iLangOpeningImpact;
    let iLangClosingImpact = row.iLangClosingImpact;
    //let iLangClosingImpact = row.iLangClosingImpact;
    let iLangClosingLocalImpact = row.iLangClosingLocalImpact;
    let AccountQID_iPath = row.AccountQID_iPath;
    let AccountQID_iUID = row.AccountQID_iUID;
    let AccountQID_Name = row.AccountQID_Name;
    let iLangAccountQID_Name = row.iLangAccountQID_Name;
    let CurrencyQID_iUID = row.CurrencyQID_iUID;
    let CurrencyQID_Name = row.CurrencyQID_Name;
    let iLangCurrencyQID_Name = row.iLangCurrencyQID_Name;
    let AnalyticalQID_Name = row.AnalyticalQID_Name;
    let AnalyticalQID_iUID = row.AnalyticalQID_iUID;
    let iLangAnalyticalQID_Name = row.iLangAnalyticalQID_Name;
    let AUnitQID_iUID = row.AUnitQID_iUID;
    let AUnitQID_Name = row.AUnitQID_Name;
    let iLangAUnitQID_Name = row.iLangAUnitQID_Name;
    let BankAccountQID_Description = row.BankAccountQID_Description;
    let iLangBankAccountQID_Description = row.iLangBankAccountQID_Description;
    let iAccountQID_Name = row.iAccountQID_Name;
    let iLangiAccountQID_Name = row.iLangiAccountQID_Name;
    let YearQID_Name = row.YearQID_Name;
    let iLangYearQID_Name = row.iLangYearQID_Name;
    let PeriodQID_Name = row.PeriodQID_Name;
    let iLangPeriodQID_Name = row.iLangPeriodQID_Name;
    let ClosingDebit = row.ClosingDebit;
    let ClosingCredit = row.ClosingCredit;
    let OpeningDebit = row.OpeningDebit;
    let OpeningCredit = row.OpeningCredit;
    let LocalClosingDebit = row.LocalClosingDebit;
    let LocalClosingCredit = row.LocalClosingCredit;
    let LocalOpeningDebit = row.LocalOpeningDebit;
    let LocalOpeningCredit = row.LocalOpeningCredit;
    $('#labelOpeningValue').val(OpeningValue + " " + OpeningImpact);
    $('#labelOpeningLocalValue').val(OpeningLocalValue + " " + OpeningImpact);
    $('#labelDebitValue').val(DebitValue);
    $('#labelDebitLocalValue').val(DebitLocalValue);
    $('#labelCreditValue').val(CreditValue);
    $('#labelCreditLocalValue').val(CreditLocalValue);
    $('#labelClosingValue').val(ClosingValue + " " + ClosingImpact);
    $('#labelClosingLocalValue').val(ClosingLocalValue + " " + ClosingLocalImpact);


}
function GetAccountnts(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "before");
        return;
    }

    if (rows.iData.length === 0) {
        $('#AuthorizationModal').modal('show');
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let iQID = row["iQID"];
    var Name = row["ContactQID_Name"];

    let CurrentAccountantQID = $('#inputhiddenAccountents').val();

    if (CurrentAccountantQID === '')
        $('#inputhiddenAccountents').val(iQID);

    
    //Account_DetailTreasury_Qry();
    initChartCommands();
    initCurrentChart();
}

function ShowEntries(result) {
    var rows = jQuery.parseJSON(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    for (i = 0; i < rows.iData.length; ++i) {
        var row = rows.iData[i];
        let ValueDiff = row.ValueDiff;
        jQuery('#labelDiff').val(ValueDiff);
    }
}
function ShowEntriesAnalytical(result) {
    var rows = jQuery.parseJSON(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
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

        htmlrow += '<tr style="color:#9933ff" id="trEntryAnalyticalTR_' + EntryQID + '">';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' + AnalyticalName + '</td>';
        htmlrow += '<td>' + AUnitName + '</td>';
        htmlrow += '<td class="text-center">';
        //table row Controls
        htmlrow += '<button type="button" name="' + AnalyticalQID + ';' + AUnitQID + '" onclick="DeletEntrieAnalyticalTR(this.name)" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" ><i class="ti-trash"></i></button>';
        //end table row
        htmlrow += '</td>';
        htmlrow += '</tr>';

    }

    jQuery('#tbodyEntriesAnalytical').html(htmlrow);

}

function DeletEntrieAnalyticalTR(Deleteargument) {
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
    var EntryQID = $('#inputhiddenTreasuryEntryQID').val();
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
                $('#trEntryAnalyticalTR_' + EntryQID).remove();
                Entry_Analytical_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}


function ShowCurrencies(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectCurrency').html('');
    $('#selectCurrency').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        let iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCurrency').append(optionCurrancy);

    }
}


/////////////insert///////////////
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
    argument.push('');//Date
    let Description = $('#textareaDescriptionEntry').val();
    argument.push(Description);//Description
    argument.push('');//SystemDescription

    //let AccountentsiQID = $('#inputhiddenAccountents').val();
    argument.push('');////AccountantQID
    argument.push('');////ByAccountantQID
    argument.push('');////IsConfirmed

    let CurrencyQID = $('#selectCurrency  option:selected').val();//CurrencyQID
    if (faltyValue(CurrencyQID)) {

        return;
    }

    argument.push(CurrencyQID)


    let AccountQID = $('#selectBankAccount  option:selected').val();//AccountQID
    if (faltyValue(AccountQID)) {


        argument.push('');
        return;
    }
    
    argument.push(AccountQID);
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');////BankAccountQID
    argument.push('');////ClassQID
    argument.push('');////CategoryQID
    argument.push('');////TotalDebit
    argument.push('');////TotalCredit
    argument.push('');////ValueDiff
    argument.push('');////IsClosed
    argument.push('');////ReferenceModule
    argument.push('');////ReferenceID
    argument.push('');////ReferenceDate

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Ins";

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
                RegisterTransactions_Ins(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });
}
function RegisterTransactions_Ins(result) {

    var rows = jQuery.parseJSON(result);
    var row = rows.iData[0];
    let ChartQID = row.ChartQID;
    let iQID = row.iQID;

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
    argument.push(ChartQID);////ChartQID
    argument.push(iQID);////iQID
    argument.push('');////iUID
    let AccountentsiQID = $('#inputhiddenAccountents').val();
    argument.push(AccountentsiQID);////AccountantQID

    let Impact = $('input[name="inlineTreasuryOptions"]:checked').val();
    argument.push(Impact);//Impact

    argument.push('');////IsFinished
    argument.push('');////iEntry
    argument.push('');////iEntryTime
    argument.push('');////iEntrySystem
    argument.push('');////iEntryDevice

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Register_Transactions.asmx/iGld_Register_Transactions_Ins";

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
                ShowRegisterTransactions(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });
}
function Entries_Detail_Ins() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    
    //alert('ChartQID = ' + argu[0] + ', iQID = ' + argu[1]);
    let arg = $('#inputhiddenTreasuryiQID').val();
    let argu = arg.split(';');
    let ChartQID = argu[0];
    let iQID = argu[1];
    let iUID = argu[2];
    var argument = [];

    argument.push(ChartQID);////ChartQID
    argument.push(iQID);////EntryQID

    argument.push('');//DetailID
    argument.push('');//YearQID
    argument.push('');//PeriodQID

    let ImpactSort = $('input[name="inlineTreasuryOptions"]:checked').val();
        argument.push('1');//Sort

    //let AccountentsiQID = $('#inputhiddenAccountents').val();
    argument.push('');//AccountantQID

    let Impact = $('input[name="inlineTreasuryOptions"]:checked').val();
    argument.push(Impact);//Impact

    let AccountTreasuryQID = $('#selectAccount_DetailTreasury  option:selected').val();//AccountQID
    if (faltyValue(AccountTreasuryQID))
        argument.push('');
    else
        argument.push(AccountTreasuryQID);
    $('#inputhiddenTreasuryAccountQID').val(AccountTreasuryQID);

    let Value = $('#inputTreasuryValue').val();
    argument.push(Value);//ValueFINIS

    argument.push('');//LocalValue
    argument.push('');//ImpactValue
    argument.push('');//ImpactLocalValue

    let CurrencyQID = $('#selectCurrency  option:selected').val();//CurrencyQID
    if (faltyValue(CurrencyQID))
        return;

    argument.push(CurrencyQID);

    argument.push('');//Exchange

    let ExchangeValue = $('#inputExchangeValue').val();
    argument.push(ExchangeValue);//ExchangeValue

    let includeAnalytical = $("#checkboxApplyAnalyticalEntry").is(':checked');
    let AnalyticalQID = '';
    let AUnitQID = '';

    if (includeAnalytical) {
        AnalyticalQID = $('#selectAnalyticals  option:selected').val();
        AUnitQID = $('#selectAnalyticalUnits  option:selected').val();
    }

    argument.push(AnalyticalQID);//AnalyticalQID
    argument.push(AUnitQID);//AUnitQID
    argument.push('');//BankAccountQID
    argument.push('');//Balance
    let BalanceImpact = $('input[name="inlineTreasuryOptions"]:checked').val();
    if (BalanceImpact === null || BalanceImpact === "" || BalanceImpact === "undefined")
        argument.push('');
    else
        argument.push(BalanceImpact);//BalanceImpact
    argument.push('');//LocalBalance

    let LocalBalanceImpact = $('input[name="inlineTreasuryOptions"]:checked').val();
    if (LocalBalanceImpact === null || LocalBalanceImpact === "" || LocalBalanceImpact === "undefined")
        argument.push('');
    else
        argument.push(LocalBalanceImpact);//BalanceImpact
    argument.push('');//ValuePCT

    //let Description = $('#textareaDescriptionEntry').val() + " - " +  $('#textareaDescriptionTreasury').val();
    let Description =  $('#textareaDescriptionTreasury').val();
    if (Description === null || Description === "" || Description === "undefined") {
        argument.push('');
    }
    else
        argument.push(Description);//Description

    argument.push('');//SystemDescription

    argument.push('');//SourceDetailID
    argument.push('');//iEntry
    argument.push('');//iEntryTime
    argument.push('');//iEntrySystem
    argument.push('');//iEntryDevice



    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_DetailsRegister_Ins";
    ShowProgressSmall("#divdetailTreasury");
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
                Entries_Qry();
                ClearSave();
                //ClearAllfeilds_EntryDetail();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                
            }
        });
}



/////////////update///////////////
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

    let arg = $('#inputhiddenTreasuryiQID').val();
    let argu = arg.split(';');
    let ChartQID = argu[0];
    let iQID = argu[1];
    let iUID = argu[2];


    var argument = [];
    argument.push(ChartQID);////ChartQID
    argument.push(ChartQID);////ChartQIDOld
    argument.push(iQID);////iQID
    argument.push(iQID);////iQIDOld

    let AccountQID = $('#selectBankAccount  option:selected').val();//AccountQID
    if (AccountQID === null || AccountQID === "undefined" || AccountQID === 'Select')
        argument.push('');
    else
        argument.push(AccountQID);

    let CurrencyQID = $('#selectCurrency option:selected').val();
    if (faltyValue(CurrencyQID)) {
        return;
    }
    argument.push(CurrencyQID);//CurrencyQID

    //let d = new Date();
    //let date = (d.getMonth() + 1) + "/" + d.getDate() + "/" + d.getFullYear();
    //argument.push(date);//Date

    let Date = $('#inputDate').val();
    if (faltyValue(Date))
        argument.push('');
    else
        argument.push(Date);


    let Description = $('#textareaDescriptionEntry').val();
    argument.push(Description);//Description
    argument.push('');////iModify

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Register_Upd";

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
                
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });
}
function RegisterTransactions_Update(){
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);


    //alert('ChartQID = ' + argu[0] + ', iQID = ' + argu[1]);
    let arg = $('#inputhiddenTreasuryiQID').val();
    let argu = arg.split(';');
    let ChartQID = argu[0];
    let iQID = argu[1];
    //let iUID = argu[2];

    var argument = [];

    argument.push(ChartQID);////ChartQID
    argument.push(ChartQID);////ChartQIDOld

    argument.push(iQID);////iQID
    argument.push(iQID);////iQIDOld
    argument.push('');//iUID

    let AccountentsiQID = $('#inputhiddenAccountents').val();
    argument.push(AccountentsiQID);//AccountantQID

    let Impact = $('input[name="inlineTreasuryOptions"]:checked').val();
    argument.push(Impact);

    argument.push(false);//IsFinished

    argument.push('');//iModify



    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Register_Transactions.asmx/iGld_Register_Transactions_Upd";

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
                RegisterTransactionsCheck_Qry();
                ShowRegisterTransactions(response.d);
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}


/////////////Delete///////////////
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

    let argu = Deleteargument.split(';');

    let ChartQID = argu[0];
    var EntryQID = argu[1];
    var DetailID = argu[2];
    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(EntryQID);//EntryQID
    argument.push(DetailID);//DetailID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Del";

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
                checkDeleteEntrie(response.d);
                $('#trEntrieDetail_' + DetailID).remove();
                Entries_Qry();
            },

            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function checkDeleteEntrie(result) {
    alert('Status = ' + result);
}


/////////////selects///////////////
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


    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Currencies.asmx/iBas_Currencies_Qry";
    ShowProgressSmall("#selectBankAccount");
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
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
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
    argument.push('');//CurrentAccountantQID
    argument.push('');//CurrencyQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//BankAccountQID
    argument.push('');//ClassQID 
    argument.push('');//CategoryQID 
    argument.push('');//ClosingAccountQID
    argument.push('');//Top
    argument.push('iSub = 0 And BankAccountQID IS NOT NULL');//Where
    argument.push('');//Keyword
    argument.push('ORDER By iUID');//Order


    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry";
    ShowProgressSmall("#divprogressselectBankAccount");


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
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

function Account_DetailTreasury_Qry() {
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
    argument.push('iSub = 0  AND isActive = 1');//Where
    argument.push('');//Keyword
    argument.push('ORDER By iUID');//Order


    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry";
    ShowProgressSmall("#divselectAccountDebit");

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
                ShowAccount_DetailTreasury(response.d);
                Analyticals_Qry();
                
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divselectAccountDebit').remove();
            }
        });

}
function ShowAccount(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectBankAccount').html('');
    $('#selectBankAccount').append('<option value="">Select</option>');

    //if (rows.iData.length === 0) {
    //    $('#AccountsModal').modal('show');
    //}
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        let iQID = row.iQID;
        let iUID = row.iUID;
        var Name = row.Name;
        var op = '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';

        $('#selectBankAccount').append(op);
    }

}


function ShowAccount_DetailTreasury(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectAccount_DetailTreasury').html('');
    $('#selectAccount_DetailTreasury').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        let iQID = row.iQID;
        let iUID = row.iUID;
        var Name = row.Name;
        var op = '';
        if (iQID === $('#selectBankAccount').val())
            op = '<option value="' + iQID + '" disabled>' + iUID + '-' + Name + '</option>';
        else
            op = '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';

        $('#selectAccount_DetailTreasury').append(op);
    }

}

function Analyticals_Qry() {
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
    argument.push('');//Top
    argument.push('IsActive = 1');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Analyticals.asmx/iGld_Analyticals_Qry";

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
                    ShowAnalyticals(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function ShowAnalyticals(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectAnalyticals').html('');
    $('#selectAnalyticals').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        let iQID = row.iQID;
        var optionAnalyticals = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticals').append(optionAnalyticals);
    }
}

function Analytical_Units_Qry(AnalyticalQID) {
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
    if (AnalyticalQID === null || AnalyticalQID === "undefined" || AnalyticalQID === "Select")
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

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Analytical_Units.asmx/iGld_Analytical_Units_Qry";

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
                    ShowAnalyticalUnits(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function ShowAnalyticalUnits(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectAnalyticalUnits').html('');
    $('#selectAnalyticalUnits').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        let iQID = row.iQID;
        var optionAnalyticalUnits = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticalUnits').append(optionAnalyticalUnits);

    }
}

//Update Chart
function UpdateChart(ChartName, iQID) {
    jQuery('#aChartsModal').text(ChartName);
    $('#inputhiddenChartQID').val(iQID);
    Account_Qry();
    Account_DetailTreasury_Qry();
    Analyticals_Qry();
    ClearAllfeilds();
}

//Check Mandatory Fields
function CheckMandatoryFields(Treasury, TreasuryValue) {

    if (TreasuryValue == '') {
        TreasuryValue = parseFloat($('#inputTreasuryValue').val());
    }
    else
        TreasuryValue = parseFloat(TreasuryValue);

    if (Treasury === '') { 
        Treasury = $('#selectAccount_DetailTreasury  option:selected').val();
    }
    if (Treasury !== '' && TreasuryValue !== 0) { 
        $("#saveTreasury").removeAttr("disabled");
        $("#finishbutton").removeAttr("disabled");
    }
    if (Treasury !== '' && TreasuryValue !== 0) { 
        $("#saveTreasury").removeAttr("disabled");
        $("#finishbutton").removeAttr("disabled");
    }
    if (Treasury === '' || TreasuryValue === 0) { 
        $("#saveTreasury").attr("disabled", "true");
    }
    if (Treasury === '' || TreasuryValue === 0) { 
        $("#saveTreasury").attr("disabled", "true");

    }
}

////////Clear///////////
function ClearAllfeilds() {
    jQuery('#inputTreasuryValue').val('0');
    $("#selectAccount_DetailTreasury").val($("#selectAccount_DetailTreasury option:first").val());
    $("#selectAccount_DetailTreasury").trigger('change');


    $("#selectAnalyticals").val($("#selectAnalyticals option:first").val());
    $("#selectAnalyticals").trigger('change');

    $("#selectAnalyticalUnits").val($("#selectAnalyticalUnits option:first").val());

    //$("#selectCurrency").val($("#selectCurrency option:first").val());
    

    jQuery('#textareaDescriptionTreasury').val('');
    jQuery('#textareaDescriptionEntry').val('');
    jQuery('#tbodyEntries_detail_Treasury').html('');
    jQuery('#tbodyEntriesAnalytical').html('');
    $('input[name=inlineTreasuryOptions][value=D]').attr('checked', true); 
    $('#checkboxApplyAnalyticalEntry').attr('checked', false); 

    
    jQuery('#inputExchangeValue').val('1');

}

function ClearSave() {
    jQuery('#inputTreasuryValue').val('0');
    $("#selectAccount_DetailTreasury").val($("#selectAccount_DetailTreasury option:first").val());
    $("#selectAccount_DetailTreasury").trigger('change');

    $("#saveTreasury").attr("disabled", "true");
    $("#textareaDescriptionTreasury").val('');
    $('#textareaDescriptionEntry').val('');


    
}

function InitEntries() {
    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#divPreloader");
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
                //Accountnts_Check_Qry();
                initCurrentChart();
                initChartCommands();
                //initCurrentChart();
                jQuery('#divPreloader').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divPreloader').remove();
            }
        });

}



function FinishCheck_Qry() {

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

    let AccountQID = $('#selectBankAccount  option:selected').val();//AccountQID

    if (faltyValue(AccountQID) || AccountQID === 'Select') {
        ClearAllfeilds();
        return;
    }
    else
        argument.push(AccountQID);

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Register_Transactions.asmx/Check";
    ShowProgressSmall("#selectBankAccount");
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
                ShowRegisterTransactionsCheck(response.d);
                ShowRegisterTransactions(response.d);
                Fiscal_Year_Period_TrialBalance_Qry();
                ClearAllfeilds();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}