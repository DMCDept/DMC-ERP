//ProductQID
function selectProductCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //let product = jQuery('#SelectProduct').val();

    //if (product !== 'Load') {
    //    return;
    //}

    //jQuery('#loadProductOption').remove();

    jQuery('#loadProduct').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u); 

    var argument = [];
    argument.push('');//iQID
    argument.push('');//RootQID
    argument.push('');//ExtensionQID
    argument.push('');//TypeQID

    //let CategoryQID = $('#SelectProductCategory').val();

    //if (CategoryQID === null || CategoryQID === "undefined" || CategoryQID === "Select" || CategoryQID === "") {
    //    argument.push('');//CategoryQID
    //}
    //else {
    //    argument.push(CategoryQID);//CategoryQID
    //}    

    argument.push('');//CategoryQID
    argument.push('');//ClassQID
    argument.push('');//SeasonQID
    argument.push('');//FamilyQID
    argument.push('');//BrandQID
    argument.push('');//MaterialQID
    argument.push('');//DegreeQID
    argument.push('');//VendorQID
    argument.push('');//OriginQID
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//TaxQID
    argument.push('');//Top

    let where = '';
    where = 'IsAllowed = 1';
   // let BatchQID = $('#SelectBatch option:selected').val();
   // let iAccountQID = $('#inputhiddeniAccountQID').val();
    //let Impact = $('#inputhiddenImpact').val();
    //if (Impact === 'D0A') {
    //    if (BatchQID === '' || BatchQID === null) {
    //        where += ' AND [HasBatch]  = \'0\'';
    //    }
    //    else {
    //        where += ' AND [HasBatch]  = \'1\'';
    //       // where += ' AND [iQID] in (SELECT [ProductQID] FROM [iWrm].[Batch_Products] WHERE [BatchQID] = \'' + BatchQID + '\' AND [iAccountQID] = \'' + iAccountQID + '\')';
    //    }
    //}
    //else {
    //    let BatchQIDDetail = $('#SelectDetailBatch option:selected').val();        
    //    if (BatchQIDDetail === '' || BatchQIDDetail === null) {
    //        where += ' AND [HasBatch]  = \'0\'';
    //    }
    //    else {
    //        where += ' AND [HasBatch]  = \'1\'';
    //        where += ' AND [iQID] in (SELECT [ProductQID] FROM [iWrm].[Batch_Products] WHERE [BatchQID] = \'' + BatchQIDDetail + '\' AND [iAccountQID] = \'' + iAccountQID + '\')';
    //    }
    //}
    argument.push(where);//Where
    argument.push('');//Keyword
    argument.push('Order By [Name] ASC');//Order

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
                initProductCommands(response.d);
                jQuery('#loadProduct').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectProduct", "before");
            }
        });


}

function initProductCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupproductoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectProduct", "before");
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
        let iUID = row["iUID"];
        //let ExpiredDate = row["ExpiredDate"]
        //$('#inputExpiredDate').val(ExpiredDate);
        productoption += '<option value="' + iQID + '">' + iUID + ' - ' + ProductName + '</option>\n';
    }
    productoption += '</optgroup>';
    jQuery('#SelectProduct').append(productoption);

}


//CategoryQID
function selectProductCategoryCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let productCategory = jQuery('#SelectProductCategory').val();

    if (productCategory !== 'Load') {
        return;
    }

    //jQuery('#loadProductCategoryOption').remove();

    jQuery('#loadProductCategory').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//CategoryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Categories.asmx/iWrm_Product_Categories_Sp_Qry";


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
                initProductCategoryCommands(response.d);
                jQuery('#loadProductCategory').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectProductCategory", "before");
            }
        });


}

function initProductCategoryCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectProductCategory", "before");
        return;
    }

    let productcategoryoption = '<optgroup id="optgroupproductcategoryoptions" label="Product Category List">\n';

    if (rows.iData.length === 0) {
        productcategoryoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        //let iUID = row["iUID"];
        let ProductCategoryDescription = row["Description"];
        //let CategoryQID = row["CategoryQID"];


        productcategoryoption += '<option value="' + iQID + '">' + ProductCategoryDescription + '</option>\n';
    }
    productcategoryoption += '</optgroup>';
    jQuery('#SelectProductCategory').append(productcategoryoption);
}

//Check product flag
function selectProductCheck(iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (iQID === '' || iQID === 'Load')
        return;

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push(iQID);//iQID
    //let Impact = $('#inputhiddenImpact').val();

    //if (Impact !== 'D0A') {

    //}
    argument.push('');//RootQID
    argument.push('');//ExtensionQID
    argument.push('');//TypeQID
    argument.push('');//CategoryQID
    argument.push('');//ClassQID
    argument.push('');//SeasonQID
    argument.push('');//FamilyQID
    argument.push('');//BrandQID
    argument.push('');//MaterialQID
    argument.push('');//DegreeQID
    argument.push('');//VendorQID
    argument.push('');//OriginQID
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//TaxQID
    let Top = 'Top 1';
    argument.push(Top);//Top
    //argument.push('IsAllowed = 1');//Where
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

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
                if ($('#detailFormLbl').html() !== 'Update') {
                    ShowBalances();
                    selectBatchSIDCommands();
                };

                initProductCheck(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectProduct", "before");
            }
        });
}

//function balanceB() {
//    ShowBalances();
//}

function initProductCheck(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectProduct", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    //let ext = $('#inputhiddenExtention').val();

    let iQID = row["iQID"];
    //let productoption = '<optgroup id="optgroupproductoptions" label="Product List">\n';

    //if (rows.iData.length === 0) {
    //    productoption += '<option value=""> No Data To Provide</option>\n';
    //}

    //for (z = 0; z < rows.iData.length; ++z) {
    //    let row = rows.iData[z];
    //    let iQID = row["iQID"];
    //    let ProductName = row["Name"];
    //    let iUID = row["iUID"];
    //    productoption += '<option value="' + iQID + '">' + iUID + ' - ' + ProductName + '</option>\n';
    //}
    //jQuery('#SelectProduct').append(productoption);
    $('#SelectProduct').val(iQID);
    // let ExtensionQID = row["ExtensionQID"];
    let HasOriginNumber = row["HasOriginNumber"];
    var HasBatch = '';
    let UsingBarcode = $('#UsingBarcode').val();
    if (UsingBarcode === 'true') {
        HasBatch = $('#inputProductHasBatch').val();
    }
    else {
        HasBatch = row["HasBatch"];
    }
    var OriginNumberRegEx = row["OriginNumberRegEx"];

    $('#inputOriginNumber').val(OriginNumberRegEx);


    //if (ExtensionQID !== '') { $("#divCheckExtention").removeClass(["d-none"]); }
    //else { $("#divCheckExtention").addClass(["d-none"]); }

    if (HasOriginNumber === 'True') { $("#divCheckOrginNo").removeClass(["d-none"]); }
    else { $("#divCheckOrginNo").addClass(["d-none"]); }

    if (HasBatch === 'True') {
        $("#divCheckBatch").removeClass(["d-none"]);
        //selectBatchSIDCommands(iQID);
    }
    else { $("#divCheckBatch").addClass(["d-none"]); }

    //if (ext === '')
    //    $('#inputhiddenExtention').val(ExtensionQID);


    let Quantity = row["Quantity"]
    $('#inputProductQuantity').val(Quantity);

}

//function initProductBarCode() {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    var argument = [];
//    argument.push('');//iQID
//    argument.push('');//RootQID
//    argument.push('');//ExtensionQID
//    argument.push('');//TypeQID
//    argument.push('');//CategoryQID
//    argument.push('');//ClassQID
//    argument.push('');//SeasonQID
//    argument.push('');//FamilyQID
//    argument.push('');//BrandQID
//    argument.push('');//MaterialQID
//    argument.push('');//DegreeQID
//    argument.push('');//VendorQID
//    argument.push('');//OriginQID
//    argument.push('');//UomQID
//    argument.push('');//PackageQID
//    argument.push('');//TaxQID
//    let Top = 'Top 1';
//    argument.push(Top);//Top
//    argument.push('');//Where
//    let Keyword = '%' + jQuery('#inputSearchDetail').val() + '%';
//    argument.push(Keyword);//Keyword
//    argument.push('');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Products.asmx/iWrm_Products_Sp_Qry";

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
//                initProductBarCodeCheck(response.d);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#SelectProduct", "after");
//            }
//        });
//}

function initProductBarCode() {


    let UsingBarcode = true;
    $('#UsingBarcode').val(UsingBarcode);
    //$('#divCheckbarcode').show();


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
    argument.push('');//WarehouseQID,

    let BarCode = jQuery('#inputSearchDetail').val();
    argument.push(BarCode);//BarCode   

    argument.push('');//IsAllowed,
    let Top = 'Top 1';
    argument.push(Top);//Top
    argument.push('');//Where
    //let Keyword = '%' + jQuery('#inputSearchDetail').val() + '%';
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Products.asmx/iWrm_Products_Sp_Qry_Search";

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
                //jQuery('#div-SelectProduct').remove();
                //$('#div-labelProductQID').show();
                initProductBarCodeCheck(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectProduct", "after");
            }
        });
}
function initProductBarCodeCheck(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectProduct", "after");
        return;
    }


    var row = rows.iData[0];
    let BarCode = row.BarCode;
    let ProductQID = row.ProductQID;
    let Name = row.Name;
    let iUID = row.iUID;
    let BatchQID = row.BatchQID;
    let BatchiUID = row.BatchiUID;
    let BatchSID = row.BatchSID;
    let ExpiredDate = row.ExpiredDate;
    let ExpireID = row.ExpireID;
    let BatP_ID = row.BatP_ID;
    let BatchExpiredDate = row.BatchExpiredDate;
    let BatchLot = row.BatchLot;
    let HasBatch = row.HasBatch;
    let UomQID = row.UomQID;
    let UomQuantity = row.UomQuantity;
    let PackageQID = row.PackageQID;
    let PackageQuantity = row.PackageQuantity;
    let UomQID_Name = row["UomQID_Name"];
    let PackageQID_Name = row["PackageQID_Name"];

    $('#hiddeninputBarcode').val(BarCode);
    $('#inputhiddenPackageQID_Name').val(PackageQID_Name);
    $('#inputhiddenUomQID_Name').val(UomQID_Name);
    $('#inputhiddenUomQuantity').val(UomQuantity);
    $('#inputhiddenPackageQuantity').val(PackageQuantity);

    $('#inputProductHasBatch').val(HasBatch);
    let Quantity = row["Quantity"]
    $('#inputProductQuantity').val(Quantity);
    if (BatchQID !== null || BatchQID !== 'undefined') {
        let DefultBatch = true;
        $('#DefultBatch').val(DefultBatch);
        $('#inputProductBatchQID').val(BatchQID);
        $('#inputProductBatchSID').val(BatchSID);
    }

    let productoption = '<option id="selectedProductOption" value="' + ProductQID + '" disapled>' + iUID + ' - ' + Name + '</option>\n';
    jQuery('#SelectProduct').append(productoption);
    jQuery('#SelectProduct').val(ProductQID);

    $('#inputhiddenProductQID').val(ProductQID);
    $('#inputExpiredDate').val(BatchExpiredDate);
    selectProductCheck(ProductQID);

}