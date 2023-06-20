
jQuery(window).ready(
    function () {

        InitEntries();

    }
);

$("#selectAnalaticalQID").change(function () {
    let AnalyticalQID = $('#selectAnalaticalQID  option:selected').val()//AnalyticalQID
    if (AnalyticalQID == null || AnalyticalQID == "undefined" || AnalyticalQID == "Select")
        $('#selectAunitQID').prop('disabled', true);
    else
        $('#selectAunitQID').prop('disabled', false);
    Analytical_Units_Qry(AnalyticalQID)
});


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



    let YearQID = $('#selectTrialYear  option:selected').val()//YearQID
    if (YearQID == null || YearQID == "undefined" || YearQID == 'Select')
        argument.push('');
    else
        argument.push(YearQID);

    let PeriodQID = $('#selectTrialPeriods  option:selected').val()//PeriodQID
    if (PeriodQID == null || PeriodQID == "undefined" || PeriodQID == 'Select')
        argument.push('');
    else
        argument.push(PeriodQID);

    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//System.Guid? ChartQID   

    let AccountQID = $('#selectAccountQID  option:selected').val()
    if (AccountQID == null || AccountQID == "undefined" || AccountQID == 'Select')
        argument.push('');
    else
        argument.push(AccountQID);//AccountQID

    let FromAccountiUiD = $('#selectFromAccountiUiD  option:selected').val();
    if (FromAccountiUiD == null || FromAccountiUiD == "undefined" || FromAccountiUiD == 'Select')
        argument.push('');
    else
        argument.push(FromAccountiUiD);//FromAccountiUID


    let ToAccountiUID = $('#selectToAccountiUiD  option:selected').val();
    if (ToAccountiUID == null || ToAccountiUID == "undefined" || ToAccountiUID == 'Select')
        argument.push('');
    else
        argument.push(ToAccountiUID);//ToAccountiUID   
    argument.push('');    //Accounts,
    argument.push(false);    //SubNodes,
    argument.push(false);    //NextNodes,

    let Fromlevel = $('#inputFromlevel').val();
    argument.push(Fromlevel);//ExchangeValue 16

    let Tolevel = $('#inputTolevel').val();
    argument.push(Tolevel);//ExchangeValue 16

    argument.push(false);    //Parent,
    argument.push(false);    //Sub,

    let All = $('input[name="inlineAllOptions"]:checked').val();
    if (All == null || All == "" || All == "undefined")
        argument.push(true);
    else
        argument.push(All);//All

    let CurrencyQID = $('#selectCurrencyQID  option:selected').val();
    if (CurrencyQID == null || CurrencyQID == "undefined" || CurrencyQID == 'Select')
        argument.push('');
    else
        argument.push(CurrencyQID);//CurrencyQID

    argument.push('');    //AnalyticalQID,
    argument.push('');    //AUnitQID,
    argument.push('');    //BankAccountQID,
    argument.push('');    //CustomQID,
    argument.push(false);    //ShowZeroBalance,
    // argument.push('');//System.Guid? iAccountQID
    argument.push('');//System.String Where
    argument.push('');//System.String Keyword
    argument.push('');//System.String Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Trial_Balance_Level.asmx/iGld_Trial_Balance_level_sp";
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

    $('#Trial_export').dataTable({
        destroy: true,
        data: row,
        sort: false,
        scrollY: "400px",
        pageLength: 100,

        lengthMenu: [[100, 150, 200, -1], ['100 rows', '150 rows', '200 rows', 'Show all']],
        //ServerSide: true,

        //"createdRow": function (row, data, dataIndex) { $(row).addClass('#');},

        columns: [
            { 'data': 'FromDate' },
            { 'data': 'ToDate' },
            { 'data': 'AccountID' },
            { 'data': 'Account Name' },
            { 'data': 'Level' },
            { 'data': 'Currency' },
            { 'data': 'Debit Opening' },
            { 'data': 'Credit Opening' },
            { 'data': 'OpeningExchange' },
            { 'data': 'Debit Local Opening' },
            { 'data': 'Credit Local Opening' },
            { 'data': 'Debit Value' },
            { 'data': 'AvgDebitExchangeValue' },
            { 'data': 'Debit Local Value' },
            { 'data': 'Credit Value' },
            { 'data': 'AvgCreditExchangeValue' },
            { 'data': 'Credit Local Value' },
            { 'data': 'Debit Closing' },
            { 'data': 'Credit Closing' },
            { 'data': 'Debit Local Closing' },
            { 'data': 'Credit Local Closing' },




        ],
        //drawCallback: function () {
        //    var api = this.api();
        //    $(api.column(2).footer()).html(
        //        api.column(2).data().sum().toLocaleString()
        //    );
        //    $(api.column(3).footer()).html(
        //        api.column(3).data().sum().toLocaleString()
        //    );
        //    $(api.column(4).footer()).html(
        //        api.column(4).data().sum().toLocaleString()
        //    );
        //    $(api.column(5).footer()).html(
        //        api.column(5).data().sum().toLocaleString()
        //    );
        //    $(api.column(6).footer()).html(
        //        api.column(6).data().sum().toLocaleString()
        //    );
        //    $(api.column(7).footer()).html(
        //        api.column(7).data().sum().toLocaleString()
        //    );
        //},
        dom: 'Bfrtip',
        buttons: [
            'copy', 'csv', 'excel', {
                'extend': 'pdfHtml5'
            }, 'print', 'pageLength'
        ]
        //lengthChange: true
        //info: true
    });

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

/////////////selects///////////////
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
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order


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
                FromShowAccountIUID(response.d);
                ToShowAccountIUID(response.d);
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

function Fiscal_Year_Periods_Qry(YearQID) {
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
    argument.push(YearQID);//YearQID
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By iUID ');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Fiscal_Year_Periods.asmx/iGld_Fiscal_Year_Periods_Qry";
    ShowProgressSmall("#selectTrialPeriods");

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
                ShowFiscal_Year_Periods(response.d);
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
function Fiscal_Years_Qry() {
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
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Fiscal_Years.asmx/iGld_Fiscal_Years_Qry";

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
                ShowFiscal_Years(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function ShowFiscal_Year_Periods(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectTrialPeriods').html('');
    $('#selectTrialPeriods').append('<option>Select</option>');
    let YearPeriodoption = '';
    let SelectCurrentMonth = '';

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Name = row.Name;
        YearPeriodoption += '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';
    }
    jQuery('#selectTrialPeriods').empty().append(YearPeriodoption);

    jQuery('#selectTrialPeriods').val(SelectCurrentMonth);
    $("#selectTrialPeriods").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
}
function ShowFiscal_Years(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectTrialYear').html('');
    let SelectCurrentYear = '';
    let optgroupYears = ' < option > Select</option>';

    for (i = 0; i < rows.iData.length; ++i) {
        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;

        optgroupYears += '<option value="' + iQID + '">' + Name + '</option>';

        if (String(Name).includes(currentYear)) {
            SelectCurrentYear = iQID;
        }

    }
    jQuery('#selectTrialYear').empty().append(optgroupYears);

    jQuery('#selectTrialYear').val(SelectCurrentYear);
    $("#selectTrialYear").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    Fiscal_Year_Periods_Qry(SelectCurrentYear);
}


//ChartQID
function ChangeChartOnChange(ChartQID) {
    $('#inputhiddenChartQID').val(ChartQID);
    Account_Qry();
    Trial_Balance_Entrirs_Qry();
    //Fiscal_Years_Qry();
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
                Account_Qry();
                Fiscal_Years_Qry();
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


/////////////End-selects///////////////


/////////////View-selects///////////////
function ShowAccount(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectAccountQID').html('');
    $('#selectAccountQID').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Name = row.Name;
        var op = '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';

        $('#selectAccountQID').append(op);
    }


}
function FromShowAccountIUID(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectFromAccountiUiD').html('');
    $('#selectFromAccountiUiD').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Name = row.Name;
        var op = '<option value="' + iUID + '">' + iUID + '-' + Name + '</option>';

        $('#selectFromAccountiUiD').append(op);
    }


}
function ToShowAccountIUID(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectToAccountiUiD').html('');
    $('#selectToAccountiUiD').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Name = row.Name;
        var op = '<option value="' + iUID + '">' + iUID + '-' + Name + '</option>';

        $('#selectToAccountiUiD').append(op);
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
    $('#selectCurrencyQID').html('');
    $('#selectCurrencyQID').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCurrencyQID').append(optionCurrancy);

    }
}
/////////////EndView-selects///////////////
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
                initCurrentChart();
                initChartCommands();
                //Account_Qry();
                Currencies_Qry();
                //Fiscal_Year_Period_TrialBalance_Qry();

                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}
