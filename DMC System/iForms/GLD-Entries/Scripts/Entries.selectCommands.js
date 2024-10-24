function initSelectCommands() {
    initChartCommands();
    
}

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

function ShowAccountants(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectAccountantsoption').html('');
    $('#selectAccountantsoption').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.ContactQID_Name;
        var iQID = row.iQID;
        var op = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAccountantsoption').append(op);
    }

    let AccountantsiQID = $('#inputhiddenAccountantsQID').val();
    let AccountantsName = $('#inputhiddenAccountantsName').val();
    $('#h6AccountantName').html(AccountantsName);

    //Entries_Qry();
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
    argument.push('iSub = 0 and isActive=1');//Where
    //BankAccountQID IS NULL
    argument.push('');//Keyword
    argument.push('ORDER BY IUID');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry_Select_Commend";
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
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });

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
    $('#selectAccount').append('<option value="">Select</option>');


    $('#selectAccountDebit').html('');
    $('#selectAccountDebit').append('<option value="">Select</option>');

    $('#selectAccountCredit').html('');
    $('#selectAccountCredit').append('<option value="">Select</option>');

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Name = row.Name;
        var op = '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';

        $('#selectAccount').append(op);
        $('#selectAccountDebit').append(op);
        $('#selectAccountCredit').append(op);
    }

    $('#selectAccount').val($('#selectAccount option:first').val()).trigger('change');
    $('#selectAccountDebit').val($('#selectAccountDebit option:first').val()).trigger('change');
    $('#selectAccountCredit').val($('#selectAccountCredit option:first').val()).trigger('change');

}

function filterAccountsCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadAccountFilter").removeClass(["d-none"]);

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
    argument.push('iSub = 0 and isActive=1'); //Where
    argument.push(''); //Keyword
    argument.push('ORDER BY iUID');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry_Select_Commend";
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
                jQuery("#loadAccountFilter").addClass(["d-none"]);
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#FilterByAccount", "before");
            }
        });
}

function initAccountFilter(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByAccount", "before");
        return;
    }

    $('#FilterByAccount').html('');
    $('#FilterByAccount').append('<option value="">Select</option>');

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Name = row.Name;
        var op = '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';

        $('#FilterByAccount').append(op);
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
                Accountants_Qry();
                Currencies_Qry();
                Entry_Categories_Qry();
                Entry_Classes_Qry();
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
        chartData += '<button type="button" name="' + iQID + '" class="btn waves-effect waves-light btn-block btn-outline-dark" data-dismiss="modal" aria-hidden="true" onclick="UpdateChart(\'' + ChartName +'\',this.name);">' + ChartName + '</button>\n';
        chartData += '</div>\n';
    }
    jQuery('#chartOptions').append(chartData);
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
    Analytical_Units_Qry(AnalyticalQID, '');
});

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
    if (faltyValue(AnalyticalQID === null)) {
        jQuery('#selectAnalyticalsUnitFilter').val('').trigger('change');
        $('#selectAnalyticalsUnitFilter').prop('disabled', true);
    }
    else
        $('#selectAnalyticalsUnitFilter').prop('disabled', false);
    Analytical_Units_Qry(AnalyticalQID, 'ready');
});

function Analyticals_Qry_Debit() {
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
                ShowDebitAnalyticals(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

function ShowDebitAnalyticals(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    $('#selectDebitAnalyticals').html('');
    $('#selectDebitAnalyticals').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticals = '<option value="' + iQID + '">' + Name + '</option>';
        $('#selectDebitAnalyticals').append(optionAnalyticals);
    }
}

$("#selectDebitAnalyticals").change(function () {
    let AnalyticalQID = $('#selectDebitAnalyticals  option:selected').val();//AnalyticalQID
    if (faltyValue(AnalyticalQID)) {
        jQuery('#selectDebitAnalyticalUnits').val('').trigger('change');
        $('#selectDebitAnalyticalUnits').prop('disabled', true);
        $("#spanReuiredDAU").addClass(["d-none"]);
    }
    else {
        $('#selectDebitAnalyticalUnits').prop('disabled', false);
        $("#spanReuiredDAU").removeClass(["d-none"]);
    }

    Analytical_Units_Qry_Debit(AnalyticalQID, 'ready');
});

function Analyticals_Qry_Credit() {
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
                ShowCreditAnalyticals(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

function ShowCreditAnalyticals(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    $('#selectCreditAnalyticals').html('');
    $('#selectCreditAnalyticals').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticals = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCreditAnalyticals').append(optionAnalyticals);

    }
}

$("#selectCreditAnalyticals").change(function () {
    let AnalyticalQID = $('#selectCreditAnalyticals  option:selected').val();//AnalyticalQID
    if (faltyValue(AnalyticalQID)) {
        jQuery('#selectCreditAnalyticalUnits').val('').trigger('change');
        $('#selectCreditAnalyticalUnits').prop('disabled', true);
        $("#spanReuiredCAU").addClass(["d-none"]);
    }
    else {
        $('#selectCreditAnalyticalUnits').prop('disabled', false);
        $("#spanReuiredCAU").removeClass(["d-none"]);
    }
    Analytical_Units_Qry_Credit(AnalyticalQID, 'ready');
});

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

function Analytical_Units_Qry_Debit(AnalyticalQID) {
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
                ShowDebitAnalyticalUnits(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

function ShowDebitAnalyticalUnits(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    $('#selectDebitAnalyticalUnits').html('');
    $('#selectDebitAnalyticalUnits').append('<option value="">Select</option>');

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticalUnits = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectDebitAnalyticalUnits').append(optionAnalyticalUnits);

    }
}

function Analytical_Units_Qry_Credit(AnalyticalQID) {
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
                ShowCreditAnalyticalUnits(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

function ShowCreditAnalyticalUnits(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    $('#selectCreditAnalyticalUnits').html('');
    $('#selectCreditAnalyticalUnits').append('<option value="">Select</option>');

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticalUnits = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCreditAnalyticalUnits').append(optionAnalyticalUnits);

    }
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
    $('#selectCurrancy').html('');
    $('#selectCurrancy').append('<option value="">Select</option>');


    $('#selectCurrencyDebit').html('');
    $('#selectCurrencyDebit').append('<option value="">Select</option>');


    $('#selectCurrencyCredit').html('');
    $('#selectCurrencyCredit').append('<option value="">Select</option>');

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCurrancy').append(optionCurrancy);
        $('#selectCurrencyDebit').append(optionCurrancy);
        $('#selectCurrencyCredit').append(optionCurrancy);

    }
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
                ShowEntryCategories(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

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
    $('#selectCategory').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCategory = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCategory').append(optionCategory);

    }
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

    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID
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

function ShowEntryClasses(result) {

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