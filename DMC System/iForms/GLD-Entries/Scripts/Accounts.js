jQuery(window).ready(
    function () {
        $('#tableAccounts').DataTable();
        InitAccounts();
    }
);


function AccountantsFilter_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argument = [];

    argument.push('');//iQID
    argument.push('');//ContactQID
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
                ShowAccountantsFilter(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

function ShowAccountantsFilter(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectAccountntsoption').html('');
    $('#selectAccountntsoption').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.ContactQID_Name;
        var iQID = row.iQID;
        var op = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAccountntsoption').append(op);
    }
    var CurrentAccountant
    CurrentAccountant = $('#inputhiddenAccountants').val();
    CurrentAccountant = jQuery.parseJSON(CurrentAccountant);

    if (CurrentAccountant.iData.length === 0)
        return;

    var rowuser = CurrentAccountant.iData[0];
    var iQID = rowuser.iQID;
    var Name = rowuser.ContactQID_Name;

    $('#h6AccountantName').html(Name);
    $('#selectAccountntsoption').val(iQID);
}

function Accountants_Check_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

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
                $('#inputhiddenAccountants').val(response.d);
                AccountantsFilter_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

//Commands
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
        chartData += '<div class="col-md-6 p-2">\n';
        chartData += '<button type="button" name="' + iQID + '" class="btn waves-effect waves-light btn-block btn-outline-dark" data-dismiss="modal" aria-hidden="true" onclick="UpdateChart(\'' + ChartName + '\',this.name);">' + ChartName + '</button>\n';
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

        if (z === 0)
            UpdateChart(ChartName, iQID);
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
                ShowAnalyticals(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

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
    $('#selectAnalyticals').append('<option value="">Select</option>');

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticals = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticals').append(optionAnalyticals);

    }
}

$("#selectAnalyticals").change(function () {
    let AnalyticalQID = $('#selectAnalyticals  option:selected').val();//AnalyticalQID
    if (faltyValue(AnalyticalQID))
        $('#selectAnalyticalUnits').prop('disabled', true);
    else
        $('#selectAnalyticalUnits').prop('disabled', false);
    Analytical_Units_Qry(AnalyticalQID);
});

function AnalyticalFilter_Qry() {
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
                ShowFilterAnalyticals(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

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
    $('#selectAnalyticalsFilter').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticals = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticalsFilter').append(optionAnalyticals);

    }
}

$("#selectAnalyticalsFilter").change(function () {
    let AnalyticalQID = $('#selectAnalyticalsFilter  option:selected').val();//AnalyticalQID
    if (faltyValue(AnalyticalQIDl)) {
        jQuery('#selectAnalyticalsUnitFilter').val('').trigger('change');
        $('#selectAnalyticalsUnitFilter').prop('disabled', true);
    }
    else
        $('#selectAnalyticalsUnitFilter').prop('disabled', false);
    ShowAnalyticalUnitsFilter(AnalyticalQID);
});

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
    if (faltyValue(AnalyticalQID))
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
                ShowAnalyticalUnitsFilter(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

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
    $('#selectAnalyticalUnits').append('<option value="">Select</option>');

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticalUnits = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticalUnits').append(optionAnalyticalUnits);

    }
}

function Analytical_UnitsFilter_Qry(AnalyticalQID) {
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
    if (faltyValue(AnalyticalQID))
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
                ShowAnalyticalUnitsFilter(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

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
    $('#selectAnalyticalsUnitFilter').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticalUnits = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticalsUnitFilter').append(optionAnalyticalUnits);

    }
}

function Currencies_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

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
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

function ShowCurrencies(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectCurrency').html('');
    $('#selectCurrency').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCurrency').append(optionCurrancy);

    }
}

function Categories_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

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
                ShowCategories(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

function ShowCategories(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectCategory').html('');
    $('#selectCategory').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCategory = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCategory').append(optionCategory);

    }
}

function ParentAccount_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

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
    argument.push('ORDER BY [iUID] ASC');//Order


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
                ShowParentAccount(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

function ShowParentAccount(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectparentAccount').html('');
    $('#selectparentAccount').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Name = row.Name;
        var op = '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';

        $('#selectparentAccount').append(op);
    }


}

function ClosingAccount_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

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
    argument.push('[iSub] = 0');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [iUID] ASC');//Order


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
                ShowClosingAccount(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

function ShowClosingAccount(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectCloseingAccount').html('');
    $('#selectCloseingAccount').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Name = row.Name;
        var op = '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';

        $('#selectCloseingAccount').append(op);
    }


}

function Classes_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argument = [];

    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);////ChartQID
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
                ShowClasses(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

function ShowClasses(result) {

    var rows = jQuery.parseJSON(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectClass').html('');
    $('#selectClass').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionClass = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectClass').append(optionClass);

    }
}

//Qry
function Accounts_Qry(ChartQID) {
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
    if (faltyValue(ChartQID)) {
        ChartQID = $('#inputhiddenChartQID').val();
    }
    argument.push(ChartQID);//ChartQID
    argument.push('');//iQID
    argument.push('');//ParentAccountQID
    argument.push('');//CurrencyQID
    let AnalyticalsQID = $('#selectAnalyticalsFilter  option:selected').val();//AnalyticalQID
    if (faltyValue(AnalyticalsQID))
        argument.push('');
    else
        argument.push(AnalyticalsQID);

    let AnalyticalsUnitQID = $('#selectAnalyticalsUnitFilter  option:selected').val();//AUnitQID
    if (faltyValue(AnalyticalsUnitQID))
        argument.push('');
    else
        argument.push(AnalyticalsUnitQID);

    argument.push('');//BankAccountQID

    let AccountantQID = $('#selectAccountntsoption  option:selected').val();//AUnitQID
    if (faltyValue(AccountantQID))
        argument.push('');
    else
        argument.push(AccountantQID);
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//ClosingAccountQID
    let Top = 'Top ' + $('#inputTop').val();//Top
    argument.push(Top);

    argument.push('');//Where

    let Keyword = $('#inputKeyword').val();//Keyword
    if (faltyValue(Keyword))
        argument.push('');
    else
        argument.push(`%${Keyword}%`);
    argument.push('ORDER BY [iUID] ASC');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry";
    ShowProgressSmall("#divtableAccounts");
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
                ShowAccounts(response.d);

                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function ShowAccounts(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#tableAccounts tbody').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    let tRecordsNo = rows.TotalRecordsNo;
    let tRecords = rows.RecordsNo;
    let tResult = rows.ResultOfRecords;
    var AccountName = rows.iAccountName;
    var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var ChartQID = row["ChartQID"];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Impact = row["Impact"];
        var IsActive = row["IsActive"];
        var ParentAccountQID_Name = row["ParentAccountQID_Name"];

        htmlrow += '<tr id="trAccounts_' + iQID + '">';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' + iUID + '</td>';
        htmlrow += '<td>' + Name + '</td>';
        htmlrow += '<td>' + Impact + '</td>';
        htmlrow += '<td>' + IsActive + '</td>';
        htmlrow += '<td>' + ('<button type="button" data-toggle="modal" data-target="#exampleModal" name="' + ChartQID + ';' + iQID + '" onclick="Accounts_Qry_form(this.name)" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" ><i class="ti-pencil-alt"></i></button>' +
            '<button type="button" name="' + ChartQID + ';' + iQID + '" onclick="DeletAccounts(this.name)" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2"><i class="ti-trash"></i></button>') +
            '</td>';
        htmlrow += '</tr>';


    }

    jQuery('#tableAccounts tbody').html(htmlrow);
    jQuery('#btnTotalRecordsNo').html(tRecordsNo);
    jQuery('#btnResultOfRecords').html(tRecords);

    jQuery('#btnRecordsNo').html(tResult);
    jQuery('#h4AccountName').html(AccountName);

}

//Save
function Accounts_Save() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argument = [];
    let iQID = $('#labelQID').text();
    if (faltyValue(iQID)) {
        let ChartQID = $('#inputhiddenChartQID').val();
        argument.push(ChartQID);////ChartQID

        argument.push('');//iQID
    }
    else {
        let ChartQID = $('#inputhiddenChartQID').val();
        argument.push(ChartQID);////ChartQID
        argument.push(ChartQID);////ChartQIDOld
        argument.push(iQID);////iQID
        argument.push(iQID);////iQIDOld
    }
    let ID = $('#inputID').val();//ID
    if (faltyValue(ID))
        argument.push('');
    else
        argument.push(ID);

    let iUID = $('#inputIUID').val();//iUID
    if (faltyValue(iUID))
        argument.push('');
    else
        argument.push(iUID);

    let Name = $('#inputName').val();//Name
    if (faltyValue(Name))
        argument.push('');
    else
        argument.push(Name);

    let Description = $('#inputDescription').val();//Description
    if (faltyValue(Description))
        argument.push('');
    else
        argument.push(Description);

    let ParentAccountQID = $('#selectParentAccountQID  option:selected').val()//ParentAccountQID
    if (faltyValue(ParentAccountQID))
        argument.push('');
    else
        argument.push(ParentAccountQID);

    let AccountantQID = $('#selectAccountantInsertTapQID  option:selected').val()//AccountantQID
    if (faltyValue(AccountantQID))
        argument.push('');
    else
        argument.push(AccountantQID);

    let Impact = $('#selectImpact  option:selected').val()//Impact
    if (faltyValue(Impact))
        argument.push('');
    else
        argument.push(Impact);

    let CurrencyQID = $('#selectCurrencyQID  option:selected').val()//CurrencyQID
    if (faltyValue(CurrencyQID))
        argument.push('');
    else
        argument.push(CurrencyQID);

    let AnalyticalQID = $('#selectAnalyticalAnalyticalsTapQID  option:selected').val()//AnalyticalQID
    if (faltyValue(AnalyticalQID))
        argument.push('');
    else
        argument.push(AnalyticalQID);

    let AUnitQID = $('#selectAnalyticalUnitAnalyticalsTapQID  option:selected').val()//AUnitQID
    if (faltyValue(AUnitQID))
        argument.push('');
    else
        argument.push(AUnitQID);

    let BankAccountQID = $('#selectBankAccount  option:selected').val()//BankAccountQID
    if (faltyValue(BankAccountQID))
        argument.push('');
    else
        argument.push(BankAccountQID);

    let ClassQID = $('#selectClassQID  option:selected').val()//ClassQID
    if (faltyValue(ClassQID))
        argument.push('');
    else
        argument.push(ClassQID);

    let CategoryQID = $('#selectCategoryQID  option:selected').val()//CategoryQID
    if (faltyValue(CategoryQID))
        argument.push('');
    else
        argument.push(CategoryQID);

    let ClosingAccountQID = $('#selectClosingAccountQID  option:selected').val()//ClosingAccountQID
    if (faltyValue(ClosingAccountQID))
        argument.push('');
    else
        argument.push(ClosingAccountQID);

    let radio = $('input[name="inlineRadioOptions"]:checked').val()//IsActive
    if (faltyValue(radio))
        argument.push('');//IsActive
    else
        argument.push(radio);

    argument.push('');//iLevel
    argument.push('');//iSub
    argument.push('');//iPath

    if (CategoryQID === null || CategoryQID === '' || CategoryQID === 'default')
    {
        alert("Please Select Account Category!")
        return;
    };

    if (ClassQID === null || ClassQID === '' || ClassQID === 'default') {
        alert("Please Select Account Class!")
        return;
    };


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "";
    if (faltyValue(iQID)) {
        srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Ins";
    } else {
        srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Upd";
    }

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
                if (faltyValue(iQID)) {
                    Showinsertingrid(response.d);
                } else {
                    ShowUbdateingrid(response.d);
                }
                ClearAllfeilds();
                AlertDissmissalText(msg, "Success", "#divEntries", "before");

            },
            error: function (response, status, err) {
                // AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                Alert(err, "Danger", "#divEntries", "before");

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

    let tRecordsNo = rows.TotalRecordsNo;
    let tRecords = rows.RecordsNo;
    let tResult = rows.ResultOfRecords;
    var AccountName = rows.iAccountName;
    var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var ChartQID = row["ChartQID"];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Impact = row["Impact"];
        var IsActive = row["IsActive"];
        var ParentAccountQID_Name = row["ParentAccountQID_Name"];

        htmlrow += '<tr id="trAccounts_' + iQID + '">';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' + iUID + '</td>';
        htmlrow += '<td>' + Name + '</td>';
        htmlrow += '<td>' + Impact + '</td>';
        htmlrow += '<td>' + IsActive + '</td>';
        htmlrow += '<td>' + ('<button type="button" data-toggle="modal" data-target="#exampleModal" name="' + ChartQID + ';' + iQID + '" onclick="Accounts_Qry_form(this.name)" class="btn waves-effect waves-light btn-primary" style="width:40%;border-radius:5px"><i class="fas fa-search"></i></button>' +
            '<button type="button" name="' + ChartQID + ';' + iQID + '" onclick="DeletAccounts(this.name)" class="btn waves-effect waves-light btn-primary" style="width:40%;border-radius:5px"><i class="mr-2 mdi mdi-delete-forever"></i></button>') +
            '</td>';
        htmlrow += '</tr>';


    }

    jQuery('#tableAccounts tbody').prepend(htmlrow);
    jQuery('#btnTotalRecordsNo').html(tRecordsNo);
    jQuery('#btnResultOfRecords').html(tRecords);
    jQuery('#btnRecordsNo').html(tResult);
    jQuery('#h4AccountName').html(AccountName);
}

function ShowUbdateingrid(result) {
    var rows = jQuery.parseJSON(result.replaceAll('\r\n'));


    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    let tRecordsNo = rows.TotalRecordsNo;
    let tRecords = rows.RecordsNo;
    let tResult = rows.ResultOfRecords;
    var AccountName = rows.iAccountName;
    var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var ChartQID = row["ChartQID"];
        var iQID = row["iQID"];
        var ID = row["ID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Impact = row["Impact"];
        var IsActive = row["IsActive"];

        var ParentAccountQID_Name = row["ParentAccountQID_Name"];


        htmlrow += '<tr id="trAccounts_' + iQID + '">';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' + ID + '</td>';
        htmlrow += '<td>' + iUID + '</td>';
        htmlrow += '<td>' + Name + '</td>';
        htmlrow += '<td>' + Impact + '</td>';
        htmlrow += '<td>' + IsActive + '</td>';
        htmlrow += '<td>' + ('<button type="button" data-toggle="modal" data-target="#exampleModal" name="' + ChartQID + ';' + iQID + '" onclick="Accounts_Qry_form(this.name)" class="btn waves-effect waves-light btn-primary" style="width:40%;border-radius:5px"><i class="fas fa-search"></i></button>' +
            '<button type="button" name="' + ChartQID + ';' + iQID + '" onclick="DeletAccounts(this.name)" class="btn waves-effect waves-light btn-primary" style="width:40%;border-radius:5px"><i class="mr-2 mdi mdi-delete-forever"></i></button>') +
            '</td>';
        htmlrow += '</tr>';


    }

    jQuery('#tableAccounts tbody').prepend(htmlrow);
    jQuery('#btnTotalRecordsNo').html(tRecordsNo);
    jQuery('#btnResultOfRecords').html(tRecords);

    jQuery('#btnRecordsNo').html(tResult);
    jQuery('#h4AccountName').html(AccountName);

}

function Accounts_Qry_form(arg) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();



    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argu = arg.split(';');

    var ChartQID = argu[0];
    var iQID = argu[1];
    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//iQID
    argument.push('');//YearQID
    argument.push('');//PeriodQID
    argument.push('');//AccountantQID
    argument.push('');//AccountantQID
    argument.push('');//ByAccountantQID
    argument.push('');//CurrencyQID
    argument.push('');//AccountQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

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
                GetAccountsform(response.d);
                Account_Analytical_Qry(arg);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });
}

function GetAccountsform(result) {

    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    var htmlrow = '';

    var row = rows.iData[0];

    var ChartQID = row.ChartQID;
    var iQID = row.iQID;
    var ID = row.ID;
    var iUID = row.iUID;
    var Name = row.Name;
    var Description = row.Description;
    var ParentAccountQID = row.ParentAccountQID;
    var AccountantQID = row.AccountantQID;
    var Impact = row.Impact;
    var CurrencyQID = row.CurrencyQID;
    var AnalyticalQID = row.AnalyticalQID;
    var AUnitQID = row.AUnitQID;
    var BankAccountQID = row.BankAccountQID;
    var ClassQID = row.ClassQID;
    var CategoryQID = row.CategoryQID;
    var ClosingAccountQID = row.ClosingAccountQID;
    var IsActive = row.IsActive;
    var iLevel = row.iLevel;
    var iSub = row.iSub;
    var iPath = row.iPath;
    var iAccountQID = row.iAccountQID;
    var iEntry = row.iEntry;
    var iEntryTime = row.iEntryTime;
    var iEntrySystem = row.iEntrySystem;
    var iEntryDevice = row.iEntryDevice;
    var iModify = row.iModify;
    var iModifyTime = row.iModifyTime;
    var iModifySystem = row.iModifySystem;
    var iModifyDevice = row.iModifyDevice;
    var iAccountQID_Name = row.iAccountQID_Name;
    var ChartQID_Name = row.ChartQID_Name;
    var ParentAccountQID_Name = row.ParentAccountQID_Name;
    var ClosingAccountQID_Name = row.ClosingAccountQID_Name;
    var AccountantQID_Name = row.AccountantQID_Name;
    var BankAccountQID_Description = row.BankAccountQID_Description;
    var ClassQID_Name = row.ClassQID_Name;
    var CategoryQID_Name = row.CategoryQID_Name;
    var CurrencyQID_Name = row.CurrencyQID_Name;
    var AnalyticalQID_Name = row.AnalyticalQID_Name;
    var AUnitQID_Name = row.AUnitQID_Name;

    jQuery('#labelChart').html(ChartQID);
    jQuery('#labelQID').html(iQID);
    jQuery('#labelAccountant').html(AccountantQID);
    jQuery('#labelCurrency').html(CurrencyQID);
    jQuery('#labelAnalytical').html(AnalyticalQID);
    jQuery('#labelAUnit').html(AUnitQID);
    jQuery('#labelBank').val(BankAccountQID);
    jQuery('#labelClass').html(ClassQID);
    jQuery('#labelCategory').html(CategoryQID);
    jQuery('#labelClosingAccount').html(ClosingAccountQID);
    jQuery('#labeliEntry').html(iEntry);
    jQuery('#labeliEntryTime').html(iEntryTime);
    jQuery('#labeliEntrySystem').html(iEntrySystem);
    jQuery('#labeliEntryDevice').html(iEntryDevice);
    jQuery('#labeliModify').html(iModify);
    jQuery('#labeliModifyTime').html(iModifyTime);
    jQuery('#labeliModifySystem').html(iModifySystem);
    jQuery('#labeliModifyDevice').html(iModifyDevice);
    jQuery('#inputID').val(ID);
    jQuery('#inputIUID').val(iUID);
    jQuery('#inputName').val(Name);
    jQuery('#selectImpact').val(Impact).trigger('change');

    if (IsActive !== "True")
        jQuery('#RadioIsActive').prop("checked", true);
    else
        $("#RadioIsActiveTrue").prop("checked", true);


    if (AccountantQID !== '') {
        jQuery('#optgroupAccountantInsertTapQIDoption').html('');
        jQuery('#optgroupAccountantInsertTapQIDoption').append('<option value="' + AccountantQID + '">' + AccountantQID_Name + '</option>');
        jQuery('#selectAccountantInsertTapQID').val(AccountantQID).trigger('change');
    }

    if (ParentAccountQID !== '') {
        jQuery('#optgroupParentAccountQIDoption').html('');
        jQuery('#optgroupParentAccountQIDoption').append('<option value="' + ParentAccountQID + '">'  + ParentAccountQID_Name + '</option>');
        jQuery('#selectParentAccountQID').val(ParentAccountQID).trigger('change');
    }
    if (ClosingAccountQID !== '') {
        jQuery('#optgroupClosingAccountQIDoption').html('');
        jQuery('#optgroupClosingAccountQIDoption').append('<option value="' + ClosingAccountQID + '">'  + ClosingAccountQID_Name + '</option>');
        jQuery('#selectClosingAccountQID').val(ClosingAccountQID).trigger('change');
    }
    if (AnalyticalQID !== '') {
        jQuery('#optgroupAnalyticalAnalyticalsTapQIDoption').html('');
        jQuery('#optgroupAnalyticalAnalyticalsTapQIDoption').append('<option value="' + AnalyticalQID + '">' + AnalyticalQID_Name + '</option>');
        jQuery('#selectAnalyticalAnalyticalsTapQID').val(AnalyticalQID).trigger('change');
    }
    if (AUnitQID !== '') {
        jQuery('#optgroupAnalyticalUnitAnalyticalsTapQIDoption').html('');
        jQuery('#optgroupAnalyticalUnitAnalyticalsTapQIDoption').append('<option value="' + AUnitQID + '">' + AUnitQID_Name + '</option>');
        jQuery('#selectAnalyticalUnitAnalyticalsTapQID').val(AUnitQID).trigger('change');
    }
    if (CurrencyQID !== '') {
        jQuery('#optgroupCurrencyQIDoption').html('');
        jQuery('#optgroupCurrencyQIDoption').append('<option value="' + CurrencyQID + '">' + CurrencyQID_Name + '</option>');
        jQuery('#selectCurrencyQID').val(CurrencyQID).trigger('change');
    }
    if (CategoryQID !== '') {
        jQuery('#optgroupCategoryQIDoption').html('');
        jQuery('#optgroupCategoryQIDoption').append('<option value="' + CategoryQID + '">' + CategoryQID_Name + '</option>');
        jQuery('#selectCategoryQID').val(CategoryQID).trigger('change');
    }
    if (ClassQID !== '') {
        jQuery('#optgroupClassQIDoption').html('');
        jQuery('#optgroupClassQIDoption').append('<option value="' + ClassQID + '">' + ClassQID_Name + '</option>');
        jQuery('#selectClassQID').val(ClassQID).trigger('change');
    }
    jQuery('#inputDescription').val(Description);

    jQuery('#selectBankAccount').val(BankAccountQID).trigger('change');
    jQuery('#selectClass').val(ClassQID).trigger('change');
    jQuery('#selectCategory').val(CategoryQID).trigger('change');

}

//Delete
function DeletAccounts(Deleteargument) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();



    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argu = Deleteargument.split(';');
    var ChartQID = argu[0];
    var iQID = argu[1];
    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//iQID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Del";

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
                AlertDissmissalText(response.d, "Danger", "#divEntries", "before");
                $('#trAccounts_' + iQID).remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

//Clear
function ClearAllfeilds() {
    jQuery('#labelChart').html('');
    jQuery('#labelQID').html('');
    jQuery('#labelAccountant').html('');
    jQuery('#labelCurrency').html('');
    jQuery('#labelAnalytical').html('');
    jQuery('#labelAUnit').html('');
    jQuery('#labelBank').html('');
    jQuery('#labelClass').html('');
    jQuery('#labelCategory').html('');
    jQuery('#labelClosingAccount').html('');
    jQuery('#labeliEntry').html('');
    jQuery('#labeliEntryTime').html('');
    jQuery('#labeliEntrySystem').html('');
    jQuery('#labeliEntryDevice').html('');
    jQuery('#labeliModify').html('');
    jQuery('#labeliModifyTime').html('');
    jQuery('#labeliModifySystem').html('');
    jQuery('#labeliModifyDevice').html('');
    jQuery('#inputID').val('');
    jQuery('#inputIUID').val('');
    jQuery('#inputName').val('');
    jQuery('#inputDescription').val('');

    jQuery('#selectImpact').val('D').trigger('change');
    jQuery('#RadioIsActiveTrue').prop("checked", true);

    jQuery('#RadioIsActiveFalse').val('');
    jQuery('#selectAccountantInsertTapQID').val(null).trigger('change');
    jQuery('#selectParentAccountQID').val(null).trigger('change');
    jQuery('#selectClosingAccountQID').val(null).trigger('change');
    jQuery('#selectAnalyticalUnits').val(null).trigger('change');
    jQuery('#selectAnalyticals').val(null).trigger('change');
    jQuery('#selectBankAccount').val(null).trigger('change');
    jQuery('#selectCurrancy').val(null).trigger('change');
    jQuery('#selectClass').val(null).trigger('change');
    jQuery('#selectCategory').val(null).trigger('change');

}

//Update Chart
function UpdateChart(ChartName, iQID) {
    jQuery('#aChartsModal').text(ChartName);
    $('#inputhiddenChartQID').val(iQID);
    AnalyticalFilter_Qry();
    //Analyticals_Qry();
    //Categories_Qry();
    //Classes_Qry();
    //ParentAccount_Qry();
    //ClosingAccount_Qry();
    Accounts_Qry(iQID);
}

function InitAccounts() {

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
                Accountants_Check_Qry();
                Currencies_Qry();
                Categories_Qry();
                Classes_Qry();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

function Account_Analytical_Qry(arg) {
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
    argument.push(iQID);//AccountQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Account_Analytical_Units.asmx/iGld_Account_Analytical_Units_Qry";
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

                ShowAccountsAnalytical(response.d);
                jQuery('#divShowProgress').remove();

            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}


function Account_Analytical_Save() {

    let IQID = $('#labelQID').text()//AccountQID
    if (faltyValue(IQID === null)) {
        AlertDissmissalText("pleass Insert Accounts first.", "Warning", "#saveEntryAnalytical", "before");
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

    let AnalyticalQID = $('#selectAnalyticalAnalyticalsTapQID  option:selected').val();//AnalyticalQID
    if (faltyValue(AnalyticalQID))
        argument.push('');
    else
        argument.push(AnalyticalQID);// AnalyticalQID


    let AUnitQID = $('#selectAnalyticalUnitAnalyticalsTapQID  option:selected').val();//AUnitQID
    if (faltyValue(AUnitQID))
        argument.push('');
    else
       argument.push(AUnitQID);
    argument.push('');//iEntry
    argument.push('');//iEntry
    argument.push('');//iEntry
    argument.push('');//AccountantQID
    argument.push('');//iEntry
    argument.push('');//iEntryTime
    argument.push('');//iEntrySystem
    argument.push('');//iEntryDevice
    argument.push('');
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Account_Analytical_Units.asmx/iGld_Account_Analytical_Units_Ins";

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
                ShowAccountsAnalytical(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

function ShowAccountsAnalytical(result) {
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
        var AccountQID = row["AccountQID"];
        var AnalyticalQID = row["AnalyticalQID"];
        var AUnitQID = row["AUnitQID"];

        //var Date = row["Date"];
        var AnalyticalName = row["AnalyticalQID_Name"];
        var AUnitName = row["AUnitQID_Name"];

        htmlrow += '<tr style="color:#9933ff" id="trAccountAnalytical_' + AccountQID + '">';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' + AnalyticalName + '</td>';
        htmlrow += '<td>' + AUnitName + '</td>';
        htmlrow += '<td class="text-center">';
        //table row Controls
        htmlrow += '<button type="button" name="' + AnalyticalQID + ';' + AUnitQID + '" onclick="DeleteAccountAnalytical(this.name)" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" ><i class="ti-trash"></i></button>';
        //end table row
        htmlrow += '</td>';
        htmlrow += '</tr>';

    }

    jQuery('#tbodyAccountAnalytical').html(htmlrow);

}

function DeleteAccountAnalytical(Deleteargument) {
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
    var AccountQID = $('#labelQID').text();

    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(AccountQID);//iQID
    argument.push(argu[0]);//AnalyticalQID
    argument.push(argu[1]);//AUnitQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Account_Analytical_Units.asmx/iGld_Account_Analytical_Units_Del";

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
                $('#trAccountAnalytical_' + AccountQID).remove();
                Account_Analytical_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}


