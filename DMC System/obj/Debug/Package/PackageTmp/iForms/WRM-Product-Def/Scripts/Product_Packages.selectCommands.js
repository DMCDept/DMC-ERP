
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


//PackageQID
function selectPackagesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let package = jQuery('#SelectPackage').val();

    if (package !== 'Load') {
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
    var srv = "/iServices/Core/Wrm/Packages.asmx/iWrm_Packages_Sp_Qry";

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
                initPackagesCommands(response.d);
                jQuery('#loadPackage').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectPackage", "after");
            }
        });


}

function initPackagesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgrouppackageoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectPackage", "after");
        return;
    }
    
    let packageoption = '<optgroup id="optgrouppackageoptions" label="Package List">\n';

    if (rows.iData.length === 0) {
        packageoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let PackageName = row["Name"];
        packageoption += '<option value="' + iQID + '">' + PackageName + '</option>\n';
    }
    packageoption += '</optgroup>';
    jQuery('#SelectPackage').append(packageoption);
}



