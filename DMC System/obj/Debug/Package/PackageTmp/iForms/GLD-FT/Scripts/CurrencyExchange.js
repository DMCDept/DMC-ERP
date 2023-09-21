

jQuery(window).ready(
    function () {
        InitEntries();
    }
);

//var table = $('#file_export').DataTable({
//    dom: 'Bfrtip',
//    buttons: [
//        'copy', 'csv', 'excel', 'pdf', 'print'
//    ]
//});
function CurrencyExchange_Save() {
    jQuery('#divMessage').remove();
    let FromCurrency = $('#selectFromCurrency  option:selected').val()//AccountQID
    if (FromCurrency == null || FromCurrency == "undefined" || FromCurrency == "From") {
        //alert('pleass select Account Debit');
        AlertDissmissalText("pleass select Currency.", "Warning", "#selectFromCurrency", "before");
        $('#selectFromCurrency').focusin();
        return;
    }
    let ToCurrency = $('#selectToCurrency  option:selected').val()//AccountQID
    if (ToCurrency == null || ToCurrency == "undefined" || ToCurrency == "To") {
        //alert('pleass select Account Credit');
        AlertDissmissalText("pleass select Secound Currency.", "Warning", "#selectToCurrency", "before");
        $('#selectToCurrency').focusin();
        return;
    }
    if (FromCurrency == ToCurrency) {
        AlertDissmissalText("Can Not Select Same Currency.", "Warning", "#selectToCurrency", "before");
        $('#selectToCurrency').focusin();
        return;
    }
    let Price = $('#inputPrice').val();
    if (Price == '0' || Price == '') {
        //alert('can not insert value 0');
        AlertDissmissalText("Value Must Be Greter Than 0.", "Warning", "#inputPrice", "before");
        $('#inputPrice').focus();
        return;
    }

    let Date = $('#inputDate').val();//Date
    if (Date == null || Date == "undefined" || Date == '') {
        //alert('can not insert value 0');
        AlertDissmissalText("can not insert Date Null.", "Warning", "#inputDate", "before");
        $('#inputDate').focus();
        return;
    }
    CurrencyExchange_Insert();
    CurrencyExchange_Qry1();
    CurrencyExchange_Qry2();

}
function CurrencyExchange_Insert() {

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
    let CurrencyQID = $('#selectFromCurrency  option:selected').val()//CurrencyQID
    if (CurrencyQID == null || CurrencyQID == "undefined" || CurrencyQID == 'From')
        argument.push('');
    else
        argument.push(CurrencyQID);


    let ToCurrencyQID = $('#selectToCurrency  option:selected').val()//ToCurrencyQID
    if (ToCurrencyQID == null || ToCurrencyQID == "undefined" || ToCurrencyQID == 'To')
        argument.push('');
    else
        argument.push(ToCurrencyQID);

    let Date = $('#inputDate').val();//Date
    if (Date == null || Date == "undefined")
        argument.push('');
    else
        argument.push(Date);

    argument.push('');////Exchange


    argument.push('0');//AdjustValue

    let BankBuyPrice = $('#inputPrice').val();//BankBuyPrice
    if (BankBuyPrice == null || BankBuyPrice == "undefined" || BankBuyPrice == "")
        argument.push('');
    else
        argument.push(BankBuyPrice);

    let BankSalePrice = $('#inputPrice').val();//BankSalePrice
    if (BankSalePrice == null || BankSalePrice == "undefined" || BankSalePrice == "")
        argument.push('');
    else
        argument.push(BankSalePrice);

    let ComputeBuyPrice = $('#inputPrice').val();//ComputeBuyPrice
    if (ComputeBuyPrice == null || ComputeBuyPrice == "undefined" || ComputeBuyPrice == "")
        argument.push('');
    else
        argument.push(ComputeBuyPrice);

    let ComputeSalePrice = $('#inputPrice').val();//ComputeSalePrice
    if (ComputeSalePrice == null || ComputeSalePrice == "undefined" || ComputeSalePrice == "")
        argument.push('');
    else
        argument.push(ComputeSalePrice);

    argument.push('');////iEntry
    argument.push('');////iEntryTime
    argument.push('');////iEntrySystem
    argument.push('');////iEntryDevice
    


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Currency_Exchange.asmx/iBas_Currency_Exchange_Ins";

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

                alert('value = ' + response.d + '');
                //
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });
}

function CurrencyExchange_Qry1() {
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

    //let CurrencyQID = $('#selectFromCurrency  option:selected').val()//CurrencyQID
    //if (CurrencyQID == null || CurrencyQID == "undefined" || CurrencyQID == 'From')
    //    argument.push('');
    //else
    //    argument.push(CurrencyQID);
    argument.push('');//CurrencyQID

    //let ToCurrencyQID = $('#selectToCurrency  option:selected').val()//ToCurrencyQID
    //if (ToCurrencyQID == null || ToCurrencyQID == "undefined" || ToCurrencyQID == 'To')
    //    argument.push('');
    //else
    //    argument.push(ToCurrencyQID);
    argument.push('');//ToCurrencyQID

    argument.push('');//Date
    argument.push('');//Exchange
    argument.push('Top 50');//Top

    let CurrencyQID = $('#selectFromCurrency  option:selected').val()//CurrencyQID
    let ToCurrencyQID = $('#selectToCurrency  option:selected').val()//ToCurrencyQID
    if (CurrencyQID == null || CurrencyQID == "undefined" || CurrencyQID == 'From' || ToCurrencyQID == null || ToCurrencyQID == "undefined" || ToCurrencyQID == 'To')
        argument.push('');//Where
    else
        argument.push('CurrencyQID = \'' + CurrencyQID +'\' and ToCurrencyQID = \'' + ToCurrencyQID +'\'');
   // argument.push('CurrencyQID = '+'');//Where
    argument.push('');//Keyword
    argument.push('Order By Date Desc');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Currency_Exchange.asmx/iBas_Currency_Exchange_Qry";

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
                ShowCurrencyExchangeGrid1(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function CurrencyExchange_Qry2() {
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

    //let CurrencyQID = $('#selectFromCurrency  option:selected').val()//CurrencyQID
    //if (CurrencyQID == null || CurrencyQID == "undefined" || CurrencyQID == 'From')
    //    argument.push('');
    //else
    //    argument.push(CurrencyQID);
    argument.push('');//CurrencyQID

    //let ToCurrencyQID = $('#selectToCurrency  option:selected').val()//ToCurrencyQID
    //if (ToCurrencyQID == null || ToCurrencyQID == "undefined" || ToCurrencyQID == 'To')
    //    argument.push('');
    //else
    //    argument.push(ToCurrencyQID);
    argument.push('');//ToCurrencyQID

    argument.push('');//Date
    argument.push('');//Exchange
    argument.push('Top 50');//Top

    //if (CurrencyQID == null || CurrencyQID == "undefined" || CurrencyQID == 'From' || ToCurrencyQID == null || ToCurrencyQID == "undefined" || ToCurrencyQID == 'To')
    //    argument.push('');//Where
    //else
    //    argument.push('');
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Date Desc');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Currency_Exchange.asmx/iBas_Currency_Exchange_Qry";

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
                ShowCurrencyExchangeGrid2(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function ShowCurrencyExchangeGrid1(result) {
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
    $('#Currency_Exchange1').dataTable({
        destroy: true,
        data: row,
        sort: false,
        scrollY: "400px",
        pageLength: 100,
        //lengthMenu: [[100, 150, 200, -1], ['100 rows', '150 rows', '200 rows', 'Show all']],

        columns: [
            { 'data': 'Date' },
            { 'data': 'BankBuyPrice' },
            //EntryQID_SystemDescription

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
        //},
        dom: 'Bfrtip',
        buttons: [
            'copy', 'csv', 'excel', {
                'extend': 'pdfHtml5'
            }, 'print'//, 'pageLength'
        ]
    });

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
function ShowCurrencyExchangeGrid2(result) {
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
    $('#Currency_Exchange2').dataTable({
        destroy: true,
        data: row,
        sort: false,
        scrollY: "400px",
        pageLength: 100,
        //lengthMenu: [[100, 150, 200, -1], ['100 rows', '150 rows', '200 rows', 'Show all']],

        columns: [
            { 'data': 'CurrencyQID_Name' },
            { 'data': 'ToCurrencyQID_Name' },
            { 'data': 'Date' },
            { 'data': 'BankBuyPrice' },
            //EntryQID_SystemDescription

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
        //},
        dom: 'Bfrtip',
        buttons: [
            'copy', 'csv', 'excel', {
                'extend': 'pdfHtml5'
            }, 'print'//, 'pageLength'
        ]
    });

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



function To_Currencies_Qry() {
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
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Currencies.asmx/iBas_Currencies_Sp_Qry";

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
                ShowTo_Currencies(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function From_Currencies_Qry() {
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
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Currencies.asmx/iBas_Currencies_Sp_Qry";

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
                ShowFrom_Currencies(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function ShowFrom_Currencies(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectFromCurrency').html('');
    $('#selectFromCurrency').append('<option>From</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectFromCurrency').append(optionCurrancy);

    }
}
function ShowTo_Currencies(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectToCurrency').html('');
    $('#selectToCurrency').append('<option>To</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectToCurrency').append(optionCurrancy);

    }
}


function CurrencyExchange_LastPrice_Qry() {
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

    let CurrencyQID = $('#selectFromCurrency  option:selected').val()//CurrencyQID
    if (CurrencyQID == null || CurrencyQID == "undefined" || CurrencyQID == 'From')
        argument.push('');
    else
        argument.push(CurrencyQID);
    //argument.push('');//CurrencyQID

    let ToCurrencyQID = $('#selectToCurrency  option:selected').val()//ToCurrencyQID
    if (ToCurrencyQID == null || ToCurrencyQID == "undefined" || ToCurrencyQID == 'To')
        argument.push('');
    else
        argument.push(ToCurrencyQID);
    //argument.push('');//ToCurrencyQID
    argument.push('');//Date
    argument.push('');//Exchange
    argument.push('Top 1');//Top
   // if (CurrencyQID == null || CurrencyQID == "undefined" || CurrencyQID == 'From' || ToCurrencyQID == null || ToCurrencyQID == "undefined" || ToCurrencyQID == 'To')
        argument.push('');//Where
    //else
    //    argument.push('');
    argument.push('');//Keyword
    argument.push('Order By Date Desc');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Currency_Exchange.asmx/iBas_Currency_Exchange_Qry";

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
                ShowLastPrice(response.d);
                CurrencyExchange_Qry1();
                CurrencyExchange_Qry2();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function ShowLastPrice(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    var row = rows.iData[0];

    var BankBuyPrices = row.BankBuyPrice;

    jQuery('#labelLastPrice').html(BankBuyPrices);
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
                //Account_Qry();
                //Currencies_Qry();
                //Entries_Detail_Qry();
                To_Currencies_Qry();
                From_Currencies_Qry();
                CurrencyExchange_Qry1();
                CurrencyExchange_Qry2();
                //CurrencyExchange_LastPrice_Qry();
                //CurrencyExchange_Qry1();
                //CurrencyExchange_Qry2();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}
