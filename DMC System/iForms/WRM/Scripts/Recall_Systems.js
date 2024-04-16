
jQuery(window).ready(
    function () {
        $('#FilterByBatch').prop('disabled', true);
        jQuery('#loadBatch').remove();
        InitRecall_Systems(); 
    }
);

//Filters
//filterWarehouseQID
function filterWarehouseCommands() {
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
    argument.push('');//iQID
    argument.push('');//WarehouseQID
    argument.push('');//TypeQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DegreeQID
    argument.push('');//KeeperQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouses.asmx/iWrm_Warehouses_Sp_Qry";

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
                initWarehouseFilter(response.d);
                jQuery('#loadWarehouse').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByWarehouse", "before");
            }
        });


}

function initWarehouseFilter(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByWarehouse", "before");
        return;
    }

    let warehousefilter = '<optgroup id="optgroupwarehousefilter" label="Warehouse List">\n';

    if (rows.iData.length === 0) {
        warehousefilter += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let WarehouseName = row["Name"];
        warehousefilter += '<option value="' + iQID + '">' + WarehouseName + '</option>\n';
    }
    warehousefilter += '</optgroup>';
    jQuery('#FilterByWarehouse').append(warehousefilter);
}

//filterProductQID
function filterProductCommands() {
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
    argument.push('');//iQID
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
    argument.push('');//Top
    argument.push('');//Where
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
                initProductFilter(response.d);
                jQuery('#loadProduct').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByProduct", "before");
            }
        });


}

function initProductFilter(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByProduct", "before");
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
        productoption += '<option value="' + iQID + '">' + iUID + ' - ' + ProductName + '</option>\n';
    }
    productoption += '</optgroup>';
    jQuery('#FilterByProduct').append(productoption);
}


//filterBatchQID

function filterBatchCommands(ProductQID) {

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
    argument.push(''); //BatchQID
    argument.push(''); //SID
    argument.push(''); //BarCode
    argument.push(ProductQID); //ProductQID
    argument.push(''); //CopySID
    argument.push(''); //UomQID
    argument.push(''); //PackageQID
    argument.push(''); //ExtensionQID
    argument.push(''); //ValueQID
    argument.push(''); //WarehouseQID
    argument.push(''); //VendorQID
    argument.push(''); //CountryQID
    argument.push(''); //TransactionQID
    argument.push(''); //DetailID
    argument.push(''); //Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push('Order By ExpiredDate ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Batch_Products.asmx/iWrm_Batch_Products_Sp_Qry";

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
                initBatchFilter(response.d);
                jQuery('#loadBatch').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByBatch", "before");
            }
        });


}

function initBatchFilter(result) {

    var rows = jQuery.parseJSON(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByBatch", "before");
        return;
    }
    $('#FilterByBatch').html('');
    $('#FilterByBatch').append('<option>Select Batch</option>');

    //let batchoption = '<optgroup id="optgroupbatchoptions" label="Batch List">\n';

    //if (rows.iData.length === 0) {
    //    batchoption += '<option value=""> No Data To Provide</option>\n';
    //}
   
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let BatchQID = row.BatchQID;
        let SID = row.SID;
        let Lot = row.Lot;
        let LocalOnHand = row.LocalOnHand;
        let ExpiredDate = row.ExpiredDate;
        let ExpiredDateSplit = ExpiredDate;
        let d = ExpiredDateSplit.split("-");
        let ExpiredDateNewForm = d[0] + '.' + d[1] + '.' + d[2];
        let BatchQID_iUID = row.BatchQID_iUID;
        let BatchQID_iVID = row.BatchQID_iVID;
        
        let batchoption = '<option value="' + BatchQID + ',' + SID + '">' + Lot + ' -(' + ExpiredDateNewForm + ')' + ' -(' + LocalOnHand + ') / ' + BatchQID_iUID + ' -(' + BatchQID_iVID + ')' + '</option>\n';
      
        jQuery('#FilterByBatch').append(batchoption);
        
    }
    //batchoption += '</optgroup>';
   
}

function SplitBatchQID() {
   
}


//Qry
function Recall_Systems_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Recall_SystemsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    let WarehouseQID = jQuery('#FilterByWarehouse').val();
        argument.push(WarehouseQID);//WarehouseQID
    let ProductQID = jQuery('#FilterByProduct').val();
    argument.push(ProductQID);//ProductQID       
     argument.push('');//ValueQID  

    let batchNew = jQuery('#FilterByBatch').val();
    let batNew = batchNew.split(',', 2);
    let BatchQID = batNew[0];
    let BatchSID = batNew[1];
        
   // let BatchQID = jQuery('#FilterByBatchQID').val();
    if (BatchQID === null || BatchQID === 'undefined' || BatchQID === 'Select Batch') {
        argument.push('');//BatchQID
        argument.push('');//BatchSID
    }
    else {
        argument.push(BatchQID);//BatchQID 
        //let BatchSID = jQuery('#FilterByBatchSID').val();
        argument.push(BatchSID);//BatchSID
    }   
    
    let IsConfirmed = '';
    if ($("#checkboxIsConfirmed").is(':checked'))
        IsConfirmed = true;
    else
        IsConfirmed = false;
    argument.push(IsConfirmed);//IsConfirmed

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    let includeClosedTransactions = '';
    if ($("#checkboxClosedTransactions").is(':checked'))
        includeClosedTransactions = true;
    else
        includeClosedTransactions = false;

    var srv = "";
    if (!includeClosedTransactions) {
        srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Recall_Systems";
    }
    else {
        srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Recall_Systems_Closed";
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
                ShowProductsCard(response.d);
                stylebtns();
                $("#Recall_SystemsLoad").addClass(["d-none"]);
                AlertDissmissalText("Item Card Generated Successfully!", "Info", "#divRecall_Systems-Grid", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRecall_Systems", "before");
            }
        });


}

function ShowProductsCard(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divRecall_Systems", "before");
        return;
    }

    var row = rows.iData;

    $('#tableRecall_Systems').dataTable({
        destroy: true,
        data: row,
        sort: false,
        scrollY: "450px",
        pageLength: 100,
        lengthMenu: [[100, 150, 200, -1], ['100', '150', '200', 'Show All']],
        //ServerSide: true,
        //"createdRow": function (row, data, dataIndex) { $(row).addClass('#');},
        columns: [
            {
                'data': function (row) {
                    return row.WarehouseQID_Description || row.WarehouseQID_Name;
                }
            },
            { 'data': 'TransactionQID_iUID' },
            { 'data': 'DateTime' },
            { 'data': 'ImpactQID_Name' },
            { 'data': 'BatchLot' },
            { 'data': 'BatchExpiredDate' },
            { 'data': 'LocalImpactQuantity' },
            { 'data': 'ImpactSign' },
            { 'data': 'OnHand' },
            { 'data': 'IsConfirmed' },
            { 'data': 'GranteeQID_Name' },
            { 'data': 'Notes' },

            
        ],
       
        drawCallback: function () {
            var api = this.api();
            $(api.column(2).footer()).html(
                api.column(2).data().sum().toLocaleString()
            );
            $(api.column(3).footer()).html(
                api.column(3).data().sum().toLocaleString()
            );
        },
        dom: 'Bfrtip',
        buttons: [
            'copy', 'csv', 'excel', {
                'extend': 'pdfHtml5'
            }, 'print'//, 'pageLength'
        ]
    });
}

//Qry
/*
function Recall_Systems_Calculate() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadCalculate").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];

    let WarehouseQID = jQuery('#FilterByWarehouse').val();
    argument.push(WarehouseQID);//WarehouseQID  

    let ProductQID = jQuery('#FilterByProduct').val();
    argument.push(ProductQID);//ProductQID      

    argument.push('');//ValueQID  

    //let BatchQID = jQuery('#FilterByBatch').val();
    //argument.push(BatchQID);//BatchQID      
    
    let batchNew = jQuery('#FilterByBatch').val();
    let batNew = batchNew.split(',', 2);
    let BatchQID = batNew[0];
    let BatchSID = batNew[1];

    // let BatchQID = jQuery('#FilterByBatchQID').val();
    if (BatchQID === null || BatchQID === 'undefined' || BatchQID === 'Select Batch') {
        argument.push('');//BatchQID
        argument.push('');//BatchSID
    }
    else {
        argument.push(BatchQID);//BatchQID 
        argument.push(BatchSID);//BatchSID
    }

    argument.push('');//IsConfirmed 

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Product_Local_Quantity_SP_Calculate";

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
                $("#loadCalculate").addClass(["d-none"]);
                AlertDissmissalText("Item Card Calculated Successfully!", "Success", "#divRecall_Systems-Grid", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRecall_Systems", "before");
            }
        });


}
*/

//checkMandatoryFilters
function Batch_Validation() {
    let ProductQID = jQuery('#FilterByProduct').val();
    $('#FilterByBatch').prop('disabled', false);
    jQuery('#loadBatch').add();
    filterBatchCommands(ProductQID);
}
//function checkMandatoryFilters() {
//    if (jQuery('#FilterByWarehouse').val() !== '' && jQuery('#FilterByProduct').val() !== '') {
//        $("#buttonSubmit").removeAttr("disabled");
//        //$("#buttonCalculate").removeAttr("disabled");

        
//    }
//    else {
//        $("#buttonSubmit").attr("disabled", "true");
//        //$("#buttonCalculate").attr("disabled", "true");
//    }
//}

//stylebtns
function stylebtns() {
    $(".table-responsive .dt-button").addClass(["btn"]);
    $(".table-responsive .dt-button").addClass(["btn-info"]);
}

//init
function InitRecall_Systems() {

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
                filterWarehouseCommands();
                filterProductCommands();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}