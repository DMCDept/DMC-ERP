
jQuery(window).ready(
    function () {
        InitEntries();
    }
);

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

    $("#EntryLoad").removeClass(["d-none"]);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID
    argument.push('');//EntryQID
    argument.push('');//DetailID
    argument.push('');//YearQID
    argument.push('');//PeriodQID

    let CurrencyQID = $('#selectCurancyLedger  option:selected').val()//CurrencyQID
    if (CurrencyQID == null || CurrencyQID == "undefined" || CurrencyQID == 'Select')
        argument.push('');
    else
        argument.push(CurrencyQID);

    let AccountQID = $('#selectAccountLedger  option:selected').val()//CurrencyQID
    if (AccountQID == null || AccountQID == "undefined" || AccountQID == 'Select')
        argument.push('');
    else
        argument.push(AccountQID);
    argument.push('');//AccountQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//SourceDetailID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [Date], [Sort], [iEntryTime], [iModifyTime], [DetailID]');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    let includeClosedTransactions = $("#checkboxClosedTransactions").is(':checked');
    var srv = "";
    if (!includeClosedTransactions) {
        srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Qry";
    }
    else {
        srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Closed_Qry";
    }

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
                ShowEntries(response.d);
                $("#EntryLoad").addClass(["d-none"]);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}
function ShowEntries(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    var row = rows.iData;
    $('#file_export').dataTable({
        destroy: true,
        data: row,
        sort: false,
        scrollY: "400px",
        pageLength: 100,
        lengthMenu: [[100, 150, 200, -1], ['100 rows', '150 rows', '200 rows', 'Show all']],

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
            { 'data': 'CraidetValue' },
            { 'data': 'DebitBalance' },
            { 'data': 'CraidetBalance' },
            { 'data': 'Description' },
            //EntryQID_SystemDescription

        ],
        drawCallback: function () {
            var api = this.api();
            $(api.column(2).footer()).html(
                api.column(2).data().sum().toLocaleString()
            );
            $(api.column(3).footer()).html(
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
            'copy', 'csv', 'excel', {
                'extend': 'pdfHtml5'
            }, 'print', 'pageLength'
        ]
    });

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
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY iUID ASC');//Order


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
                //ShowAccountDebit(response.d);
                //ShowAccountCredit(response.d);
                jQuery('#loadAccountLedger').addClass(["d-none"]);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });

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

//ChartQID
function ChangeChartOnChange(ChartQID) {
    $('#inputhiddenChartQID').val(ChartQID);
    Entries_Detail_Qry();
    Account_Qry();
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
    argument.push('');//Top
    //argument.push('IsActive = 1');//Where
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
                //Account_Qry();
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
                initChartCommands();
                initCurrentChart();
                Account_Qry();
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
