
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


//UomQID
function selectUnits_Of_MeasureCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Units_Of_Measure = jQuery('#SelectUnits_Of_Measure').val();

    if (Units_Of_Measure !== 'Load') {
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
    argument.push('');//iAccountQID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Units_Of_Measure.asmx/iWrm_Units_Of_Measure_Sp_Qry";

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
                initUnits_Of_MeasureCommands(response.d);
                jQuery('#loadUnits_Of_Measure').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectUnits_Of_Measure", "after");
            }
        });


}

function initUnits_Of_MeasureCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupuomoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectUnits_Of_Measure", "after");
        return;
    }
    
    let uomoption = '<optgroup id="optgroupuomoptions" label="Units_Of_Measure List">\n';

    if (rows.iData.length === 0) {
        uomoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Units_Of_MeasureName = row["Name"];
        uomoption += '<option value="' + iQID + '">' + Units_Of_MeasureName + '</option>\n';
    }
    uomoption += '</optgroup>';
    jQuery('#SelectUnits_Of_Measure').append(uomoption);
}




