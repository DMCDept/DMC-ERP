
//ProductQID
function selectProductsCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();


    let product = jQuery('#SelectProduct').val();

    if (product !== 'Load') {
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
    argument.push(''); //iQID
    argument.push(''); //RootQID
    argument.push(''); //ExtensionQID
    argument.push(''); //TypeQID
    argument.push(''); //CategoryQID
    argument.push(''); //ClassQID
    argument.push(''); //SeasonQID
    argument.push(''); //FamilyQID
    argument.push(''); //BrandQID
    argument.push(''); //MaterialQID
    argument.push(''); //DegreeQID
    argument.push(''); //VendorQID
    argument.push(''); //OriginQID
    argument.push(''); //UomQID
    argument.push(''); //PackageQID
    argument.push(''); //TaxQID
    argument.push(''); //Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push('ORDER BY [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Products.asmx/iWrm_Products_Sp_Qry";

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
                initProductsCommands(response.d);
                jQuery('#loadProduct').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectProduct", "after");
            }
        });


}

function initProductsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupproductoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectProduct", "after");
        return;
    }

    let productoption = '<optgroup id="optgroupproductoptions" label="Product List">\n';

    if (rows.iData.length === 0) {
        productoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ProductName = row["Name"];
        productoption += '<option value="' + iQID + '">' + ProductName + '</option>\n';
    }
    productoption += '</optgroup>';
    jQuery('#SelectProduct').append(productoption);
}


//ValueQID
function selectValuesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let value = jQuery('#SelectValue').val();

    if (value !== 'Load') {
        return;
    }


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let ExtensionQID = $('#inputhiddenExtension_Value').val();
    var argument = [];
    argument.push('');//iQID  
    argument.push(ExtensionQID);//ExtensionQID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Extension_Values.asmx/iWrm_Extension_Values_Sp_Qry";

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
                initValuesCommands(response.d);
                jQuery('#loadValue').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectValue", "after");
            }
        });


}

function initValuesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupvalueoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectValue", "after");
        return;
    }
    
    let valueoption = '<optgroup id="optgroupvalueoptions" label="Value List">\n';

    if (rows.iData.length === 0) {
        valueoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ValueName = row["Name"];
        valueoption += '<option value="' + iQID + '">' + ValueName + '</option>\n';
    }
    valueoption += '</optgroup>';
    jQuery('#SelectValue').append(valueoption);
}


//ExtensionQID
function selectExtensionsCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let extension = jQuery('#SelectExtension').val();

    if (extension !== 'Load') {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Extensions.asmx/iWrm_Extensions_Sp_Qry";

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
                initExtensionsCommands(response.d);
                jQuery('#loadExtension').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectExtension", "after");
            }
        });


}

function initExtensionsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupextensionoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectExtension", "after");
        return;
    }

    let extensionoption = '<optgroup id="optgroupextensionoptions" label="Extension List">\n';

    if (rows.iData.length === 0) {
        extensionoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ExtensionName = row["Name"];
        extensionoption += '<option value="' + iQID + '">' + ExtensionName + '</option>\n';
    }
    extensionoption += '</optgroup>';
    jQuery('#SelectExtension').append(extensionoption);
}




