//ProductQID
//function selectProductCommands() {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    let product = jQuery('#SelectProduct').val();

//    if (product !== 'Load') {
//        return;
//    }

//    jQuery('#loadProductOption').remove();

//    jQuery('#loadProduct').removeClass(["d-none"]);

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    var argument = [];
//    let BatchQID = $('#inputhiddenProductByBatchesQID').val();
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
//    argument.push('');//Top
//    //let bbqid = $('#SelectGrantee').val()
//    if (BatchQID !== '' || BatchQID !== null)
//    {
//        argument.push('IQID in (select ProductQID FROM [iWrm].[Batch_Products] WHERE BatchQID = \'' + BatchQID +'\')');//Where
//    }
//    else
//    {
//        argument.push('');//Where
//    }
//    argument.push('');//Keyword
//    argument.push('Order By [Name] ASC');//Order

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
//                initProductCommands(response.d);
//                jQuery('#loadProduct').addClass(["d-none"]);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#SelectProduct", "before");
//            }
//        });


//} //delete

//function initProductCommands(result) {

//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;
    
//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#SelectProduct", "before");
//        return;
//    }

//    let productoption = '<optgroup id="optgroupproductoptions" label="Product List">\n';

//    if (rows.iData.length === 0) {
//        productoption += '<option value=""> No Data To Provide</option>\n';
//    }

//    for (z = 0; z < rows.iData.length; ++z) {
//        let row = rows.iData[z];
//        let iQID = row["iQID"];
//        let ProductName = row["Name"];
//        let iUID = row["iUID"];
//        productoption += '<option value="' + iQID + '">' + iUID + ' - ' + ProductName + '</option>\n';
//    }
//    jQuery('#SelectProduct').append(productoption);
//} //delete

//Check product flag
//function selectProductCheck(iQID) {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    if (iQID === '' || iQID === 'Load')
//        return;

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    var argument = [];
//    argument.push(iQID);//iQID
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
//    argument.push('');//Keyword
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
//                initProductCheck(response.d);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#SelectProduct", "before");
//            }
//        });


//}

//function initProductCheck(result) {

//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;


//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#SelectProduct", "before");
//        return;
//    }

//    let stringRow = JSON.stringify(rows.iData[0]);
//    let row = JSON.parse(stringRow);

//    let ext = $('#inputhiddenExtention').val();

//    let iQID = row["iQID"];
//    let ExtensionQID = row["ExtensionQID"];
//    let HasOriginNumber = row["HasOriginNumber"];
//    let HasBatch = row["HasBatch"];
//    var OriginNumberRegEx = row["OriginNumberRegEx"];

//    $('#inputOriginNumber').val(OriginNumberRegEx);

//    if (ExtensionQID !== '') { $("#divCheckExtention").removeClass(["d-none"]); }
//    else { $("#divCheckExtention").addClass(["d-none"]); }

//    if (HasOriginNumber === 'True') { $("#divCheckOrginNo").removeClass(["d-none"]); }
//    else { $("#divCheckOrginNo").addClass(["d-none"]); }

//    if (HasBatch === 'True') { $("#divCheckBatch").removeClass(["d-none"]); }
//    else { $("#divCheckBatch").addClass(["d-none"]); }

//    if (ext === '')
//        $('#inputhiddenExtention').val(ExtensionQID);

//}

function initProductBarCode() {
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
    argument.push(jQuery('#inputSearchDetail').val());//BarCode,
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
                initProductBarCodeCheck(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectProduct", "after");
            }
        });
}

function initProductBarCodeCheck(result) {
    var rows = jQuery.parseJSON(result);
    //var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectProduct", "after");
        return;
    }

    var row = rows.iData[0];
    let BarCode = row.BarCode
    let ProductQID = row.ProductQID
    let Name = row.Name
    let BatchQID = row.BatchQID
    let BatchiUID = row.BatchiUID
    let BatchSID = row.BatchSID
    let ExpiredDate = row.ExpiredDate
    let ExpireID = row.ExpireID
    let BatP_ID = row.BatP_ID
    let BatchExpiredDate = row.BatchExpiredDate
    let BatchLot = row.BatchLot
       


    $('#labelProductQID').html(Name);
    $('#labelDetailBatch').html(BatchiUID);
    $('#labelBatchProduct').html(BatP_ID + BatchLot + '- (' + BatchExpiredDate + ')');
    $('#inputExpiredDate').val(BatchExpiredDate);
    $('#inputhiddenExpiredDate').val(BatchExpiredDate);
    //$('#inputBatchLot').val(BatchLot);

    $('#inputhiddenlabelProductQID').val(ProductQID);
    $('#inputhiddenlabelDetailBatch').val(BatchQID);
    $('#inputhiddenlabelBatchProduct').val(BatchSID);
     

}


//$("#element").addEventListener("keyup", function (event) {
//    if (event.key === "Enter") {
//        // do something
//        initProductBarCode(); $('#detailFormLbl').text('Insert Product');

//    }
//});

