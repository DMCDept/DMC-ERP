jQuery(window).ready(
    function () {
        InitEntries();
    }
);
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
                Accountnts_Check_Qry();
                initCurrentChart();
                initChartCommands();
                Currencies_Qry();
                //Entries_Detail_Qry();

                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}


function Entries_Qry() {
    Trial_Balance_Entrirs_Qry();

    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();


    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    $("#EntryLoad").removeClass(["d-none"]);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID

    let AccountQID = $('#selectAccountLedger').val()//AccountQID
    if (AccountQID === null || AccountQID === "undefined" || AccountQID === 'Select') {
        AccountQID = $('#inputhiddenAccountLedger').val();
        argument.push(AccountQID);
    }
    else
        argument.push(AccountQID);


    let CurrencyQID = $('#selectCurancyLedger  option:selected').val()//CurrencyQID
    if (CurrencyQID == null || CurrencyQID == "undefined" || CurrencyQID == 'Select')
        argument.push('');
    else
        argument.push(CurrencyQID);

    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//BankAccountQID

    let Datefrom = $('#inputDatefromLedger').val()
    //let DatefromSplit = $('#inputDatefromLedger').val().split('/');//Where
    //let currentDatefrom = DatefromSplit[0] + '/' + DatefromSplit[1] + '/' + DatefromSplit[2];
    if (Datefrom != null && Datefrom != "undefined" && Datefrom != '' && Datefrom != "undefined//undefined")
        argument.push(Datefrom);//FromDate
    else
        argument.push('');//FromDate


    // let Dateto = $('#inputDateToLedger').val();//Where
    //// let currentDateTo = DatetoSplit[0] + '/' + DatetoSplit[1] + '/' + DatetoSplit[2];
    // if (Dateto != null && Dateto != "undefined" && Dateto != '' && Dateto != "undefined//undefined") 
    //     argument.push(Dateto);//ToDate
    // else
    argument.push(Datefrom);//ToDate


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Ledger_Entries_Sp_Qry";
    ShowProgressSmall("#divEntryDetail");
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
                $("#EntryLoad").addClass(["d-none"]);
                ShowEntries(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}
function ShowEntries(result) {
    //document.write(result);
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;
    //var Policy = jQuery('#divPoliciesPanel').html();
    //jQuery('#divPolicies').html('');


    //jQuery('#tbodyEntries_detail').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    var row = rows.iData;
    var Opening = $('#inputhiddenOpening').val()
    var Debit = $('#inputhiddenDebit').val()
    var Credit = $('#inputhiddenCredit').val();
    var Closing = $('#inputhiddenClosing').val();

    var headtext = "Opening Value: " + Opening + '<br/>' +
        "Debit Value: " + Debit + '<br/>' +
        "Credit Value: " + Credit + '<br/>' +
        "Closing Value: " + Closing;


    $('#file_export').dataTable({
        destroy: true,
        data: row,
        sort: false,
        scrollY: "450px",
        pageLength: 100,
        lengthMenu: [[100, 150, 200, -1], ['100', '150', '200', 'Show All']],
        columns: [
            {
                'data': 'EntryQID_iUID',
                render: function (data, type, row) {
                    let EntryQID = row.EntryQID;
                    let ChartQID = row.ChartQID;
                    return `<a class="text-info"  data-toggle="modal" data-target=".bs-showDetail-modal-lg" name="${ChartQID},${EntryQID}" onclick="Entries_Detail_Qry(this.name);">${data}</a>`;
                }
            },
            { 'data': 'Date' },
            { 'data': 'DebitValue' },
            { 'data': 'CreditValue' },
            { 'data': 'Balance' },
            { 'data': 'LocalBalance' },
            { 'data': 'BalanceImpact' },
            { 'data': 'LocalBalanceImpact' },
            { 'data': 'Description' },
            //EntryQID_SystemDescription

        ],
        drawCallback: function () {
            var api = this.api();
            $(api.column(2).footer()).attr('name', "Total").html(
                api.column(2).data().sum().toLocaleString()
            );
            $(api.column(3).footer()).attr('name', "Total").html(
                api.column(3).data().sum().toLocaleString()
            );
            $(api.column(4).footer()).html(
                api.column(4).data().sum().toLocaleString()
            );
            $(api.column(5).footer()).html(
                api.column(5).data().sum().toLocaleString()
            );
        },
        dom: 'Bfrtip',
        buttons: [
            'copy', 'csv', 'excel',
            {
                
                extend: 'print',
                text: 'Print current page',
                autoPrint: false,
                

                messageTop: function () {
                    return headtext;

                },

            
                exportOptions: {
                    columns: ':visible',
                },

                customize: function (win) {
                    $(win.document.body).find('table').addClass('display').css('font-size', '9px');
                    $(win.document.body).find('tr:nth-child(odd) td').each(function (index) {
                        $(this).css('background-color', '#D0D0D0');
                    });
                    $(win.document.body).find('h1').css('text-align', 'center');
                }

            },
            
        ]
        //select: {
        //    style: 'single'
        //}

    });

}

//function Fiscal_Year_Period_TrialBalance_Qry() {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    var Entrycred;

//    Entrycred = jQuery('#inputhiddenCredential').val();

//    Entrycred = JSON.parse(Entrycred);
//    var arr = [];
//    arr.push(Entrycred.h);
//    arr.push(Entrycred.m);
//    arr.push(Entrycred.u);



//    var argument = [];
//    let ChartQID = $('#inputhiddenChartQID').val();
//    argument.push(ChartQID);//ChartQID
//    argument.push('');//YearQID
//    argument.push('');//PeriodQID
//    argument.push('');//DetailID

//    let AccountQID = $('#selectAccountLedger').val()//AccountQID
//    if (AccountQID === null || AccountQID === "undefined" || AccountQID === 'Select') {
//        AccountQID = $('#inputhiddenAccountLedger').val();
//        argument.push(AccountQID);
//    }
//    else
//        argument.push(AccountQID);
//    argument.push('');//CurrencyQID
//    argument.push('');//AnalyticalQID
//    argument.push('');//AUnitQID
//    argument.push('');//BankAccountQID
//    argument.push('');//Top

//    let Datetrial = $('#inputDatefromLedger').val()

//    argument.push('\'' + Datetrial + '\' Between fromDate and ToDate');//Where
//    argument.push('');//Keyword
//    argument.push('');//Order

//    let data = { Credential: arr, Data: argument };
//    let datastr = JSON.stringify(data);
//    let srv = "/iServices/Core/Gld/Fiscal_Year_Period_TrialBalance.asmx/iGld_Fiscal_Year_Period_TrialBalance_Qry";
//    ShowProgressSmall("#divTrial_export");
//    $.ajax(
//        {
//            type: "POST",
//            url: srv,
//            data: datastr,
//            contentType: "application/json; charset=utf-8",
//            dataType: "json",
//            //async: "true",
//            //cache: "false",
//            success: function (response) {
//                ShowFiscal_Year_Period_TrialBalance(response.d);
//                jQuery('#divShowProgress').remove();
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
//                jQuery('#divShowProgress').remove();
//            }
//        });
//}
//function ShowFiscal_Year_Period_TrialBalance(result) {
//    var rows = jQuery.parseJSON(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (rows.iData.length === 0) {
//        $('#labelOpeningValue').html('0.0');
//        $('#labelDebitValue').html('0.0');
//        $('#labelCreditValue').html('0.0');
//        $('#labelClosingValue').html('0.0');
//        return;
//    };

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#divPreloader", "after");
//        return;
//    }

//    var row = rows.iData[0];


//    let ChartQID = row.ChartQID;
//    var YearQID = row.YearQID;
//    var PeriodQID = row.PeriodQID;
//    var DetailID = row.DetailID;
//    var FromDate = row.FromDate;
//    var ToDate = row.ToDate;
//    var AccountQID = row.AccountQID;
//    var CurrencyQID = row.CurrencyQID;
//    var AnalyticalQID = row.AnalyticalQID;
//    var AUnitQID = row.AUnitQID;
//    var BankAccountQID = row.BankAccountQID;
//    var OpeningImpact = row.OpeningImpact;
//    var OpeningValue = row.OpeningValue;
//    var OpeningLocalValue = row.OpeningLocalValue;
//    var OpeningExchange = row.OpeningExchange;
//    var OpeningExchangeValue = row.OpeningExchangeValue;
//    var DebitValue = row.DebitValue;
//    var DebitLocalValue = row.DebitLocalValue;
//    var AvgDebitExchangeValue = row.AvgDebitExchangeValue;
//    var CreditValue = row.CreditValue;
//    var CreditLocalValue = row.CreditLocalValue;
//    var AvgCreditExchangeValue = row.AvgCreditExchangeValue;
//    var ClosingImpact = row.ClosingImpact;
//    var ClosingValue = row.ClosingValue;
//    var ClosingLocalImpact = row.ClosingLocalImpact;
//    var ClosingLocalValue = row.ClosingLocalValue;
//    var IsClosed = row.IsClosed;
//    var IsActivated = row.IsActivated;
//    var iAccountQID = row.iAccountQID;
//    var iEntry = row.iEntry;
//    var iEntryTime = row.iEntryTime;
//    var iEntrySystem = row.iEntrySystem;
//    var iEntryDevice = row.iEntryDevice;
//    var iModify = row.iModify;
//    var iModifyTime = row.iModifyTime;
//    var iModifySystem = row.iModifySystem;
//    var iModifyDevice = row.iModifyDevice;
//    var iLangOpeningImpact = row.iLangOpeningImpact;
//    var iLangClosingImpact = row.iLangClosingImpact;
//    //var iLangClosingImpact = row.iLangClosingImpact;
//    var iLangClosingLocalImpact = row.iLangClosingLocalImpact;
//    var AccountQID_iPath = row.AccountQID_iPath;
//    var AccountQID_iUID = row.AccountQID_iUID;
//    var AccountQID_Name = row.AccountQID_Name;
//    var iLangAccountQID_Name = row.iLangAccountQID_Name;
//    var CurrencyQID_iUID = row.CurrencyQID_iUID;
//    var CurrencyQID_Name = row.CurrencyQID_Name;
//    var iLangCurrencyQID_Name = row.iLangCurrencyQID_Name;
//    var AnalyticalQID_Name = row.AnalyticalQID_Name;
//    var AnalyticalQID_iUID = row.AnalyticalQID_iUID;
//    var iLangAnalyticalQID_Name = row.iLangAnalyticalQID_Name;
//    var AUnitQID_iUID = row.AUnitQID_iUID;
//    var AUnitQID_Name = row.AUnitQID_Name;
//    var iLangAUnitQID_Name = row.iLangAUnitQID_Name;
//    var BankAccountQID_Description = row.BankAccountQID_Description;
//    var iLangBankAccountQID_Description = row.iLangBankAccountQID_Description;
//    var iAccountQID_Name = row.iAccountQID_Name;
//    var iLangiAccountQID_Name = row.iLangiAccountQID_Name;
//    var YearQID_Name = row.YearQID_Name;
//    var iLangYearQID_Name = row.iLangYearQID_Name;
//    var PeriodQID_Name = row.PeriodQID_Name;
//    var iLangPeriodQID_Name = row.iLangPeriodQID_Name;
//    var ClosingDebit = row.ClosingDebit;
//    var ClosingCredit = row.ClosingCredit;
//    var OpeningDebit = row.OpeningDebit;
//    var OpeningCredit = row.OpeningCredit;
//    var LocalClosingDebit = row.LocalClosingDebit;
//    var LocalClosingCredit = row.LocalClosingCredit;
//    var LocalOpeningDebit = row.LocalOpeningDebit;
//    var LocalOpeningCredit = row.LocalOpeningCredit;
//    $('#labelOpeningValue').html(OpeningValue);
//    $('#labelDebitValue').html(DebitValue);
//    $('#labelCreditValue').html(CreditValue);
//    $('#labelClosingValue').html(ClosingValue);


//}

/////////////selects///////////////

function Trial_Balance_Entrirs_Qry() {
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
    argument.push(ChartQID);//System.Guid? ChartQID

    let AccountQID = $('#selectAccountLedger').val()//AccountQID
    if (AccountQID === null || AccountQID === "undefined" || AccountQID === 'Select')
        argument.push('');
    else
        argument.push(AccountQID);//AccountQID


    let Datefrom = $('#inputDatefromLedger').val()
    if (Datefrom != null && Datefrom != "undefined" && Datefrom != '' && Datefrom != "undefined//undefined")
        argument.push(Datefrom);//FromDate
    else { argument.push('') };//FromDate

    argument.push(Datefrom);//ToDate
    argument.push('');//FromAccountiUID
    argument.push('');// toAccountiUID
    argument.push('');// Accounts

    argument.push(false);// sub node
    argument.push(false);//NextNode
    argument.push(false);//AccounLevel
    argument.push(false);//Parent
    argument.push(true);//All

    let CurrencyQID = $('#selectCurancyLedger  option:selected').val()//CurrencyQID
    if (CurrencyQID == null || CurrencyQID == "undefined" || CurrencyQID == 'Select')
        argument.push('');
    else
        argument.push(CurrencyQID);//CurrencyQID

    argument.push('');;//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//System.Guid? BankAccountQID
    argument.push('');//System.Guid? CustomQID
    argument.push(true);//Confirmed
    argument.push(true);//Balanced
    //argument.push('');//System.Guid? iAccountQID
    argument.push('');//System.String Where
    argument.push('');//System.String Keyword
    argument.push('');//System.String Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Trial_Balance_Entries.asmx/iGld_Trial_Balance_Entries_Qry";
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
                ShowTrialBalance(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}
function ShowTrialBalance(result) {
    var rows = jQuery.parseJSON(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (rows.iData.length === 0) {
        $('#labelOpeningValue').html('0.0');
        $('#labelDebitValue').html('0.0');
        $('#labelCreditValue').html('0.0');
        $('#labelClosingValue').html('0.0');
        return;
    };

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    var row = rows.iData[0];


    let ChartQID = row.ChartQID;
    var YearQID = row.YearQID;
    var PeriodQID = row.PeriodQID;
    var DetailID = row.DetailID;
    var FromDate = row.FromDate;
    var ToDate = row.ToDate;
    var AccountQID = row.AccountQID;
    var CurrencyQID = row.CurrencyQID;
    var AnalyticalQID = row.AnalyticalQID;
    var AUnitQID = row.AUnitQID;
    var BankAccountQID = row.BankAccountQID;
    var OpeningImpact = row.OpeningImpact;
    var OpeningValue = row.OpeningValue;
    var OpeningLocalValue = row.OpeningLocalValue;
    var OpeningExchange = row.OpeningExchange;
    var OpeningExchangeValue = row.OpeningExchangeValue;
    var DebitValue = row.DebitValue;
    var DebitLocalValue = row.DebitLocalValue;
    var AvgDebitExchangeValue = row.AvgDebitExchangeValue;
    var CreditValue = row.CreditValue;
    var CreditLocalValue = row.CreditLocalValue;
    var AvgCreditExchangeValue = row.AvgCreditExchangeValue;
    var ClosingImpact = row.ClosingImpact;
    var ClosingValue = row.ClosingValue;
    var ClosingLocalImpact = row.ClosingLocalImpact;
    var ClosingLocalValue = row.ClosingLocalValue;
    var IsClosed = row.IsClosed;
    var IsActivated = row.IsActivated;
    var iAccountQID = row.iAccountQID;
    var iEntry = row.iEntry;
    var iEntryTime = row.iEntryTime;
    var iEntrySystem = row.iEntrySystem;
    var iEntryDevice = row.iEntryDevice;
    var iModify = row.iModify;
    var iModifyTime = row.iModifyTime;
    var iModifySystem = row.iModifySystem;
    var iModifyDevice = row.iModifyDevice;
    var iLangOpeningImpact = row.iLangOpeningImpact;
    var iLangClosingImpact = row.iLangClosingImpact;
    //var iLangClosingImpact = row.iLangClosingImpact;
    var iLangClosingLocalImpact = row.iLangClosingLocalImpact;
    var AccountQID_iPath = row.AccountQID_iPath;
    var AccountQID_iUID = row.AccountQID_iUID;
    var AccountQID_Name = row.AccountQID_Name;
    var iLangAccountQID_Name = row.iLangAccountQID_Name;
    var CurrencyQID_iUID = row.CurrencyQID_iUID;
    var CurrencyQID_Name = row.CurrencyQID_Name;
    var iLangCurrencyQID_Name = row.iLangCurrencyQID_Name;
    var AnalyticalQID_Name = row.AnalyticalQID_Name;
    var AnalyticalQID_iUID = row.AnalyticalQID_iUID;
    var iLangAnalyticalQID_Name = row.iLangAnalyticalQID_Name;
    var AUnitQID_iUID = row.AUnitQID_iUID;
    var AUnitQID_Name = row.AUnitQID_Name;
    var iLangAUnitQID_Name = row.iLangAUnitQID_Name;
    var BankAccountQID_Description = row.BankAccountQID_Description;
    var iLangBankAccountQID_Description = row.iLangBankAccountQID_Description;
    var iAccountQID_Name = row.iAccountQID_Name;
    var iLangiAccountQID_Name = row.iLangiAccountQID_Name;
    var YearQID_Name = row.YearQID_Name;
    var iLangYearQID_Name = row.iLangYearQID_Name;
    var PeriodQID_Name = row.PeriodQID_Name;
    var iLangPeriodQID_Name = row.iLangPeriodQID_Name;
    var ClosingDebit = row.ClosingDebit;
    var ClosingCredit = row.ClosingCredit;
    var OpeningDebit = row.OpeningDebit;
    var OpeningCredit = row.OpeningCredit;
    var LocalClosingDebit = row.LocalClosingDebit;
    var LocalClosingCredit = row.LocalClosingCredit;
    var LocalOpeningDebit = row.LocalOpeningDebit;
    var LocalOpeningCredit = row.LocalOpeningCredit;
    $('#inputhiddenOpening').val(OpeningValue)
    $('#inputhiddenDebit').val(DebitValue)
    $('#inputhiddenCredit').val(CreditValue)
    $('#inputhiddenClosing').val(ClosingValue)

    $('#labelOpeningValue').html(OpeningValue);
    $('#labelDebitValue').html(DebitValue);
    $('#labelCreditValue').html(CreditValue);
    $('#labelClosingValue').html(ClosingValue);

    ////document.write(result);
    //var rows = jQuery.parseJSON(result);


    //var msg = rows.iMessage;
    //var cls = rows.iClass;
    ////var Policy = jQuery('#divPoliciesPanel').html();
    ////jQuery('#divPolicies').html('');


    ////jQuery('#tbodyEntries_detail').html('');

    //if (cls !== "Success") {
    //    AlertDissmissalText(msg, cls, "#divPreloader", "after");
    //    return;
    //}
    //var row = rows.iData;

    //$('#Trial_export').dataTable({
    //    destroy: true,
    //    data: row,
    //    sort: false,
    //    scrollY: "400px",
    //    pageLength: 100,

    //    lengthMenu: [[100, 150, 200, -1], ['100 rows', '150 rows', '200 rows', 'Show all']],
    //    //ServerSide: true,

    //    //"createdRow": function (row, data, dataIndex) { $(row).addClass('#');},

    //    columns: [
    //        { 'data': 'iUID' },
    //        { 'data': 'AccountQID_Name' },
    //        { 'data': 'OpeningDebit' },
    //        { 'data': 'OpeningCredit' },
    //        { 'data': 'DebitValue' },
    //        { 'data': 'CreditValue' },
    //        { 'data': 'ClosingDebit' },
    //        { 'data': 'ClosingCredit' },


    //    ],
    //    drawCallback: function () {
    //        var api = this.api();
    //        $(api.column(2).footer()).html(
    //            api.column(2).data().sum().toLocaleString()
    //        );
    //        $(api.column(3).footer()).html(
    //            api.column(3).data().sum().toLocaleString()
    //        );
    //        $(api.column(4).footer()).html(
    //            api.column(4).data().sum().toLocaleString()
    //        );
    //        $(api.column(5).footer()).html(
    //            api.column(5).data().sum().toLocaleString()
    //        );
    //        $(api.column(6).footer()).html(
    //            api.column(6).data().sum().toLocaleString()
    //        );
    //        $(api.column(7).footer()).html(
    //            api.column(7).data().sum().toLocaleString()
    //        );
    //    },
    //    dom: 'Bfrtip',
    //    buttons: [
    //        'copy', 'csv', 'excel', {
    //            'extend': 'pdfHtml5'
    //        }, 'print', 'pageLength'
    //    ]
    //    //lengthChange: true
    //    //info: true
    //});

    //$('#Trial_export  tbody').css('display', 'block');
    //table.columns.adjust().draw();
    //var htmlrow = '';
    //for (i = 0; i < rows.iData.length; ++i) {

    //    var row = rows.iData[i];
    //    //var ChartQID = row["ChartQID"];
    //    //var iQID = row["iQID"];
    //    //var Date = row["Date"];
    //    var Value = row["Value"];
    //    var Impact = row["Impact"];
    //    var iLangEntryQID_Description = row["iLangEntryQID_Description"];
    //    var iLangAccountQID_Name = row["iLangAccountQID_Name"];

    //    htmlrow += '<tr>';
    //    htmlrow += '<td>' + (i + 1) + '</td>';
    //    htmlrow += '<td>' + Impact + '</td>';
    //    htmlrow += '<td>' + iLangEntryQID_Description + '</td>';
    //    htmlrow += '<td>' + iLangAccountQID_Name + '</td>';
    //    htmlrow += '<td>' + Value + '</td>';
    //    //htmlrow += '<td>' + Value + '</td>';
    //    //htmlrow += '<td>' + ('<button type="button" data-toggle="modal" data-target="#exampleModal" name="' + ChartQID + ';' + iQID + '" onclick="Entries_Qry_form(this.name)" class="btn waves-effect waves-light btn-primary" style="width:40%;border-radius:5px"><i class="fas fa-search"></i></button>' +
    //    //'<button type="button" name="' + ChartQID + ';' + iQID + '" onclick="DeletEntrie(this.name)" class="btn waves-effect waves-light btn-primary" style="width:40%;border-radius:5px"><i class="mr-2 mdi mdi-delete-forever"></i></button>') + '</td>';
    //    htmlrow += '</tr>';

    //}


    //jQuery('#tbodyfile_export').html(htmlrow);

    //jQuery('#atotalnumberTable').html(NumberOfTable);
    //jQuery('#atotalnumbersearch').html(NumberOfsearch); +

    // jQuery('#spantotalnumberGrid').html(NumberOfGrid);
    //jQuery('#h4AccountName').html(AccountName);

}


function Account_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadAccountLedger").removeClass(["d-none"]);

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
    argument.push('iSub = 0 and AccountantQID is not null');//Where
    argument.push('');//Keyword
    argument.push('Order by iuid');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry";
    //ShowProgressSmall("#divselectCurrancy");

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
                jQuery('#loadAccountLedger').addClass(["d-none"]);
                //ShowAccountDebit(response.d);
                //ShowAccountCredit(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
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
    $('#selectAccountLedger').html('');
    $('#selectAccountLedger').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Name = row.Name;
        var op = '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';

        $('#selectAccountLedger').append(op);
    }
    $('#inputhiddenAccountLedger').val(iQID);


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
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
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
    $('#selectCurancyLedger').html('');
    $('#selectCurancyLedger').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCurancyLedger').append(optionCurrancy);

    }
}
function Accountnts_Check_Qry() {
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
                // $('#inputhiddenAccountents').val(response.d);
                GetAccountants(response.d);
                Accountnts_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function GetAccountants(result) {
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

    //var rowuser = CurrentAccountant.iData[0];
    var iQID = row["iQID"];
    var Name = row["ContactQID_Name"];

    let CurrentAccountantQID = $('#inputhiddenAccountentsQID').val();
    let CurrentAccountantName = $('#inputhiddenAccountentsName').val();

    if (CurrentAccountantQID === '')
        $('#inputhiddenAccountentsQID').val(iQID);

    if (CurrentAccountantName === '')
        $('#inputhiddenAccountentsName').val(Name);
}

/////////////Charts///////////////
function ChangeChartOnChange(ChartQID) {
    $('#inputhiddenChartQID').val(ChartQID);
    Account_Qry();
    //Entries_Detail_Qry();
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
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}
function initCharts(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "before");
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
        chartData += '<button type="button" name="' + iQID + '" class="btn waves-effect waves-light btn-block btn-outline-dark" data-dismiss="modal" aria-hidden="true" onclick="' + chartLbl + 'ChangeChartOnChange(this.name);">' + ChartName + '</button>\n';
        chartData += '</div>\n';

    }
    jQuery('#chartOptions').append(chartData);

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
    argument.push('IsActive = 1');//Where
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
                $("#loadCharts").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}
function getChart(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "before");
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

/////////////Endselects///////////////
function Accountnts_Qry() {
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
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function ShowAccountants(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectAccountnt').html('');
    $('#selectAccountnt').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.ContactQID_Name;
        var iQID = row.iQID;
        var op = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAccountnt').append(op);
    }

}

//Details
function Entries_Detail_Qry(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    jQuery('#DetailLoad').removeClass('d-none');

    var Argus = argu.split(',', 2);
    let ChartQID = Argus[0];
    let EntryQID = Argus[1];

    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(EntryQID);//EntryQID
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

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Qry";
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
                jQuery('#DetailLoad').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });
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

        htmlrow += '<tr id="trEntrieDetail_' + DetailID + '">';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' + AccountQID_iUID + '</td>';
        htmlrow += '<td>' + AccountQID_Name + '</td>';
        htmlrow += '<td>' + Description + '</td>';
        htmlrow += '<td>' + LocalValue + '</td>';
        htmlrow += '<td>' + DebitValue + '</td>';
        htmlrow += '<td>' + CraidetValue + '</td>';
        htmlrow += '</tr>';
    }

    jQuery('#tbodyEntries_detail').html(htmlrow);

}