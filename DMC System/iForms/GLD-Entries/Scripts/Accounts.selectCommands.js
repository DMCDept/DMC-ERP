function selectAccountantCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadAccountantQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadAccountantQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//ContactQID
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accountants.asmx/iGld_Accountants_Qry";
    //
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
                initAccountantCommands(response.d);
                $("#loadAccountantQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectAccountantQID", "after");
            }
        });


}

function initAccountantCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupAccountantQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectAccountantQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupAccountantQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupAccountantQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let AccountantQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ContactQID_Name = row["ContactQID_Name"];
        AccountantQIDoption += '<option value="' + iQID + '">' + ContactQID_Name + '</option>\n';
    }
    jQuery('#optgroupAccountantQIDoption').append(AccountantQIDoption);
    $("#selectAccountantQID").select2();
}

function selectAccountantInsertTapCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadAccountantInsertTapQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadAccountantInsertTapQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//ContactQID
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accountants.asmx/iGld_Accountants_Qry";
    //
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
                initAccountantInsertTapCommands(response.d);
                $("#loadAccountantInsertTapQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectAccountantInsertTapQID", "after");
            }
        });


}

function initAccountantInsertTapCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupAccountantInsertTapQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectAccountantInsertTapQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupAccountantInsertTapQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupAccountantInsertTapQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let AccountantInsertTapQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ContactQID_Name = row["ContactQID_Name"];
        AccountantInsertTapQIDoption += '<option value="' + iQID + '">' + ContactQID_Name + '</option>\n';
    }
    jQuery('#optgroupAccountantInsertTapQIDoption').append(AccountantInsertTapQIDoption);
    $("#selectAccountantInsertTapQID").select2();
}

function selectAnalyticalCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadAnalyticalQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadAnalyticalQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID
    argument.push('');//iQID
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Analyticals.asmx/iGld_Analyticals_Qry";
    //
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
                initAnalyticalCommands(response.d);
                $("#loadAnalyticalQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectAnalyticalQID", "after");
            }
        });


}

function initAnalyticalCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupAnalyticalQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectAnalyticalQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupAnalyticalQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupAnalyticalQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let AnalyticalQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        AnalyticalQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupAnalyticalQIDoption').append(AnalyticalQIDoption);
    $("#selectAnalyticalQID").select2();
}

function selectAnalyticalUnitCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadAnalyticalUnitQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadAnalyticalUnitQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID
    let AnalyticalQID = $('#selectAnalyticalQID').val();
    argument.push(AnalyticalQID);//AnalyticalQID
    argument.push('');//iQID
    argument.push('');//ParentUnitQID
    argument.push('');//ClosingAccountQID
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Analytical_Units.asmx/iGld_Analytical_Units_Qry";
    //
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
                initAnalyticalUnitCommands(response.d);
                $("#loadAnalyticalUnitQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectAnalyticalUnitQID", "after");
            }
        });


}

function initAnalyticalUnitCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupAnalyticalUnitQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectAnalyticalUnitQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupAnalyticalUnitQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupAnalyticalUnitQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let AnalyticalUnitQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        AnalyticalUnitQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupAnalyticalUnitQIDoption').append(AnalyticalUnitQIDoption);
    $("#selectAnalyticalUnitQID").select2();
}

function selectParentAccountCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadParentAccountQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadParentAccountQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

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
    //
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
                initParentAccountCommands(response.d);
                $("#loadParentAccountQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectParentAccountQID", "after");
            }
        });


}

function initParentAccountCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupParentAccountQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectParentAccountQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupParentAccountQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupParentAccountQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let ParentAccountQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        ParentAccountQIDoption += '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>\n';
    }
    jQuery('#optgroupParentAccountQIDoption').append(ParentAccountQIDoption);
    $("#selectParentAccountQID").select2();
}


function selectClosingAccountCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadClosingAccountQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadClosingAccountQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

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
    argument.push('');//Keyword
    argument.push('ORDER BY [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry";
    //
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
                initClosingAccountCommands(response.d);
                $("#loadClosingAccountQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectClosingAccountQID", "after");
            }
        });


}

function initClosingAccountCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupClosingAccountQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectClosingAccountQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupClosingAccountQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupClosingAccountQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let ClosingAccountQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        ClosingAccountQIDoption += '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>\n';
    }
    jQuery('#optgroupClosingAccountQIDoption').append(ClosingAccountQIDoption);
    $("#selectClosingAccountQID").select2();
}

function selectAnalyticalAnalyticalsTapCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadAnalyticalAnalyticalsTapQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadAnalyticalAnalyticalsTapQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID
    argument.push('');//iQID
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Analyticals.asmx/iGld_Analyticals_Qry";
    //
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
                initAnalyticalAnalyticalsTapCommands(response.d);
                $("#loadAnalyticalAnalyticalsTapQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectAnalyticalAnalyticalsTapQID", "after");
            }
        });


}

function initAnalyticalAnalyticalsTapCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupAnalyticalAnalyticalsTapQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectAnalyticalAnalyticalsTapQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupAnalyticalAnalyticalsTapQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupAnalyticalAnalyticalsTapQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let AnalyticalATQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        AnalyticalATQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupAnalyticalAnalyticalsTapQIDoption').append(AnalyticalATQIDoption);
    $("#selectAnalyticalAnalyticalsTapQID").select2();
}

function selectAnalyticalUnitAnalyticalsTapCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadAnalyticalUnitAnalyticalsTapQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadAnalyticalUnitAnalyticalsTapQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID
    let AnalyticalQID = $('#selectAnalyticalAnalyticalsTapQID').val();
    argument.push(AnalyticalQID);//AnalyticalQID
    argument.push('');//iQID
    argument.push('');//ParentUnitQID
    argument.push('');//ClosingAccountQID
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Analytical_Units.asmx/iGld_Analytical_Units_Qry";
    //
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
                initAnalyticalUnitAnalyticalsTapCommands(response.d);
                $("#loadAnalyticalUnitAnalyticalsTapQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectAnalyticalUnitQID", "after");
            }
        });


}

function initAnalyticalUnitAnalyticalsTapCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupAnalyticalUnitQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectAnalyticalUnitAnalyticalsTapQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupAnalyticalUnitAnalyticalsTapQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupAnalyticalUnitAnalyticalsTapQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let AnalyticalUnitQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        AnalyticalUnitQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupAnalyticalUnitAnalyticalsTapQIDoption').append(AnalyticalUnitQIDoption);
    $("#selectAnalyticalUnitAnalyticalsTapQID").select2();
}

function selectCurrencyCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadCurrencyQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadCurrencyQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//CountryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Currencies.asmx/iBas_Currencies_Qry";
    //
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
                initCurrencyCommands(response.d);
                $("#loadCurrencyQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectCurrencyQID", "after");
            }
        });


}

function initCurrencyCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupCurrencyQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectCurrencyQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupCurrencyQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupCurrencyQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let CurrencyQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        CurrencyQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupCurrencyQIDoption').append(CurrencyQIDoption);
    $("#selectCurrencyQID").select2();
}

function selectCategoryCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadCategoryQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadCategoryQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
   
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID
    argument.push('');// iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Account_Categories.asmx/iGld_Account_Categories_Qry";
    //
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
                initCategoryCommands(response.d);
                $("#loadCategoryQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectCategoryQID", "after");
            }
        });


}

function initCategoryCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupCategoryQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectCategoryQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupCategoryQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupCategoryQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let CategoryQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        CategoryQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupCategoryQIDoption').append(CategoryQIDoption);
    $("#selectCategoryQID").select2();
}

function selectClassCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadClassQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadClassQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID
    argument.push('');// iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Account_Classes.asmx/iGld_Account_Classes_Qry"; 
    //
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
                initClassCommands(response.d);
                $("#loadClassQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectClassQID", "after");
            }
        });


}

function initClassCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupClassQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectClassQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupClassQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupClassQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let ClassQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        ClassQIDoption += '<option value="' + iQID + '">'  + Name + '</option>\n';
    }
    jQuery('#optgroupClassQIDoption').append(ClassQIDoption);
    $("#selectClassQID").select2();
}

