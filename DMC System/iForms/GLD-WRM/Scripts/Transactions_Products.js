jQuery(window).ready(
    function () {

        InitLocalBalances();



    }
);

//Filters
//filterYearQID
function TransactionProducts_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    $("#Transaction_ProductsLoad").removeClass(["d-none"]);

    var cred;
    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    let WarehouseQID = $('#inputhiddenWarehouse').val();
    let TransactionQID = $('#inputhiddenTransaction').val();
    let EmpactQID = $('#SelectTransaction').val();
    let Top = 'Top ' + jQuery('#inputTop').val();

    // إضافة المعاملات المطلوبة بناءً على سيرفر C#
    argument.push(''); // WarehouseQID
    argument.push(''); // TransactionQID
    argument.push(''); // Placeholder 3
    argument.push(''); // Placeholder 4
    argument.push(''); // Placeholder 5
    argument.push(''); // Placeholder 6
    argument.push(''); // Placeholder 7
    argument.push(''); // Placeholder 8
    argument.push(''); // Placeholder 9
    argument.push(''); // Placeholder 10
    argument.push(''); // Placeholder 11
    argument.push(''); // Placeholder 12
    argument.push(''); // Placeholder 13
    argument.push(''); // Placeholder 14
    argument.push(''); // Placeholder 15
    argument.push(''); // Placeholder 16
    argument.push(''); // Placeholder 17
    argument.push(EmpactQID); // ImpactQID
    argument.push(''); // Placeholder 17
    argument.push(''); // Placeholder 17
    argument.push(''); // Placeholder 17
    argument.push(Top); // Top condition

    // جلب قيم UnitCost من وإلى من المستخدم
    let unitCostStart = parseFloat($('#unitCostStart').val());
    let unitCostEnd = parseFloat($('#unitCostEnd').val());

    // فلتر ZeroUnitCost: إذا كان checkbox مفعل أو غير مفعل
    let showZeroUnitCost = $('#ZeroUnitCost').prop('checked');
    let where = 'IsConfirmed=1 and IsDeleted=0';

    // إذا المستخدم أدخل رينج
    if (!isNaN(unitCostStart) && !isNaN(unitCostEnd)) {
        where += ` and UnitCost >= ${unitCostStart} and UnitCost <= ${unitCostEnd}`;
        where += " and Impact IN ('D0A', 'B1S')";
    } else {
        // إذا ما أدخل رينج، نرجع للفلترة حسب الـ checkbox
        if (showZeroUnitCost) {
            where += ' and UnitCost=0';
            where += " and Impact IN ('D0A', 'B1S')";
        } else {
            where += ' and UnitCost<>0';
            where += " and Impact IN ('D0A', 'B1S')";
        }
    }

    argument.push(where); // Where condition

    let Keyword = jQuery('#inputSearch').val();
    argument.push('%' + Keyword + '%'); // Keyword
    argument.push(''); // Order

    // إعداد البيانات لإرسالها
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Qry";

    // إرسال الطلب إلى السيرفر
    $.ajax({
        type: "POST",
        url: srv,
        data: datastr,
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (response) {
            // عرض النتائج
            ShowTransactionProducts(response.d);
            $("#Transaction_ProductsLoad").addClass(["d-none"]);
        },
        error: function (response, status, err) {
            AlertDissmissalText(err, "Danger", "#divTransactionProducts", "before");
        }
    });
}



function selectAllCheckboxes(selectAllCheckbox) {
    var checkboxes = document.querySelectorAll('.selectRowCheckbox');
    checkboxes.forEach(function (checkbox) {
        checkbox.checked = selectAllCheckbox.checked;
    });
}


function getSelectedRows() {
    var selectedRows = [];
    var checkboxes = document.querySelectorAll('.selectRowCheckbox:checked');
    checkboxes.forEach(function (checkbox) {
        selectedRows.push(checkbox.getAttribute('data-rowid'));
    });
    return selectedRows;
}
function showTransactionGrid() {
    // إظهار الجريد
    document.getElementById('transactionGrid').classList.remove('d-none');
    // إظهار الـ Modal
    $('#transactionModal').modal('show');
    Balances_Local_Transaction_Products_Qry();
}


function ShowTransactionProducts(result) {
    var rows = JSON.parse(result);
     
    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tableTransaction_Products').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactionProducts", "before");
        return;
    }


    var rownumber = '1';


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var WarehouseQID = row["WarehouseQID"];
        var TransactionQID = row["TransactionQID"];
        var SID = row["SID"];
        var ProductQID = row["ProductQID"];
        //let ProductQID_iUID = row["ProductQID_iUID"];
        let ExtraCost = row["ExtraCost"];
        let Value = row["Value"];
        //let BatchLot = row['BatchLot'];
       // let TotalQuantity = row["TotalQuantity"];
        let TransactionQID_iUID = row["TransactionQID_iUID"];
        let ImpactQID_Name = row["ImpactQID_Name"];
        let DateTime = row["DateTime"];
        let ProductQID_iUID = row["ProductQID_iUID"];
        let ProductQID_Name = row["ProductQID_Name"];
        let BatchLot = row["BatchLot"];
        let TotalQuantity = row["TotalQuantity"];
        let Quantity = row["Quantity"];
        let UnitCost = row["UnitCost"];

        rowdetails += '<tr class="align-content-center"  id="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-tr">';
        rowdetails += '<td class="text-center"> <input type="checkbox" class="selectRowCheckbox" data-rowid="${WarehouseQID}-${TransactionQID}-${SID}"</td>';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';


        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ProductQID_iUIDField">' + TransactionQID_iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ProductQID_NameField">' + ImpactQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-BatchLotField">' + DateTime + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ExtraCostField">' + ProductQID_iUID + '-' + ProductQID_Name + '<br>' + BatchLot + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ValueField">' + Quantity + '</td>';

        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-TotalQuantityField">' + TotalQuantity + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-TotalQuantityField">' + UnitCost + '</td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + WarehouseQID + ',' + TransactionQID + ',' + SID + ',' + ProductQID + '" onclick=" GetTransactionProductinfo(this.name);' +  '" data-toggle="modal" data-target="#numberModal"><i class="ti-pencil-alt"></i></a>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tableTransaction_Products').append(rowdetails);

}

function GetTransactionProductinfo(Argu) {
    jQuery('#Inputunitcost').val('');



    var Argus = Argu.split(',', 4);
    let WarehouseQID = Argus[0];
    let TransactionQID = Argus[1];
    let SID = Argus[2];
    let ProductQID = Argus[3];

    $('#inputhiddenWarehouse').val(WarehouseQID);
    $('#inputhiddenTransaction').val(TransactionQID);
    $('#inputhiddenSID').val(SID);
    $('#inputhiddenProductQID').val(ProductQID);

}



function TransactionProducts_Upd_UnitCost() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#TransactionDetailsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

 

    let WarehouseQID = $('#inputhiddenWarehouse').val();
    let TransactionQID = $('#inputhiddenTransaction').val();
    let SID = $('#inputhiddenSID').val();
    let ProductQID = $('#inputhiddenProductQID').val();


    // تعريف مصفوفة argument
    var argument = [];
    argument.push(WarehouseQID);//WarehouseQID
    argument.push(WarehouseQID);//WarehouseQID
    argument.push(TransactionQID);//TransactionQID       
    argument.push(TransactionQID);//TransactionQID       
    argument.push(SID);//SID    
    argument.push(SID);//SID    
    let UnitCost = parseFloat($('#Inputunitcost').val().replace(/[^0-9.]/g, ''));
    //let LocalUnitCost = $('#inputhiddenLocalUnitCost').val();
    //if (UnitCost == 0 || UnitCost == '') {
    //    UnitCost = LocalUnitCost;
    //}

    //// تحقق مما إذا كانت قيمة LocalUnitCost فارغة أو تساوي 0
    //if (LocalUnitCost === 0 || LocalUnitCost === '') {
    //    LocalUnitCost === 0;
    //}
    argument.push(UnitCost);//UnitCost    

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Upd_UnitCost";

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
                AlertDissmissalText('Unit Cost Updated Successfully!', "Success", "#divTransactionProducts", "before");
                $('#numberModal').modal('hide');

                $("#Transaction_ProductsLoad").addClass(["d-none"]);
                TransactionProducts_Qry();

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactionProducts", "before");
            }
        });
}




function SelectTransactionsCommands() {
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
    argument.push('');//Where
    argument.push(" Impact IN ('D0A', 'B1S')");//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push('%' + Keyword +'%'); // Keyword

    argument.push('Order By Name ASC');//Order
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/WRM/Transaction_Impact.asmx/iWrm_Transaction_Impact_Sp_Qry";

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
                initTransactionCommands(response.d);
                jQuery('#loadTransactions').addClass(["d-none"]);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectTransaction", "before");
            }
        });


}


function initTransactionCommands(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectTransaction", "before");
        return;
    }

    let impactwarehouseoption = '<optgroup id="optgroupimpactwarehouseoptions" label="Impact Warehouse List">\n';

    if (rows.iData.length === 0) {
        impactwarehouseoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let impactrow = rows.iData[z];
        let impactiQID = impactrow["iQID"];
        let impactiUID = impactrow["iUID"];
        let impactWarehouseName = impactrow["Name"];
        impactwarehouseoption += '<option value="' + impactiQID + '">' + impactWarehouseName + '</option>\n';
    }
    jQuery('#SelectTransaction').append(impactwarehouseoption);
}

function Balances_Local_Transaction_Products_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Transaction_ProductsLoad").removeClass(["d-none"]);

    var cred;
    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    let WarehouseQID = $('#inputhiddenWarehouse').val();
    let TransactionQID = $('#inputhiddenTransaction').val();
    let EmpactQID = $('#SelectTransaction').val();
    let Top = 'Top 10' ;
    let ProductQID =  $('#inputhiddenProductQID').val();


    // إضافة المعاملات المطلوبة بناءً على سيرفر C#
    argument.push(''); // YearQID
    argument.push(''); // PeriodQID
    argument.push(''); // BalanceWarehouseQID 3
    argument.push(''); // Method 4
    argument.push(''); // BalanceSID 5
    argument.push(''); // WarehouseQID 6
    argument.push(''); // TransactionQID 7
    argument.push(''); // SID 8
    argument.push(''); // BarCode 9
    argument.push(ProductQID); // ProductQID 10
    argument.push(''); // KitQID 11
    argument.push(''); // RootQID 12
    argument.push(''); // CopySID 13
    argument.push(''); // UomQID 14
    argument.push(''); // PackageQID 15
    argument.push(''); // ExtensionQID 16
    argument.push(''); // ValueQID 17
    argument.push(''); // BatchQID
    argument.push(''); // BatchSID 17
    argument.push(''); // RepQID 17
    argument.push(''); // GranteeQID 17
    argument.push(''); // GranteeQID 17
    argument.push(''); // GranteeQID 17
    argument.push(''); // ImpactWarehouseQID 17

    argument.push(''); // ImpactQID 17
    argument.push(''); // KeeperQID 17

    argument.push(Top); // Top condition

    // فلتر ZeroUnitCost: إذا كان checkbox مفعل أو غير مفعل
    let showZeroUnitCost = $('#ZeroUnitCost').prop('checked');


    let where = "impact = 'D0A' and IsConfirmed=1 and IsDeleted=0 and [LocalImpactUnitCost] > 0";  // إحاطة القيمة D0A بعلامات اقتباس مفردة
    argument.push(where); // إضافة شرط WHERE للمصفوفة


    let Keyword = jQuery('#inputSearch').val();
    argument.push('%' + Keyword + '%'); // Keyword
    argument.push('order by periodQID desc'); // Order

    // إعداد البيانات لإرسالها
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Balances_Local_Transaction_Products_Sp_Qry";

    // إرسال الطلب إلى السيرفر
    $.ajax({
        type: "POST",
        url: srv,
        data: datastr,
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (response) {
            // عرض النتائج
            ShowTransactionProducts_Balances_Local(response.d);
            $("#Transaction_ProductsLoad").addClass(["d-none"]);

        },
        error: function (response, status, err) {
            AlertDissmissalText(err, "Danger", "#divTransactionProducts", "before");
        }
    });
}


function ShowTransactionProducts_Balances_Local(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#transactionTableBody').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactionProducts", "before");
        return;
    }


    var rownumber = '1';


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var WarehouseQID = row["WarehouseQID"];
        var WarehouseQID_Name = row["WarehouseQID_Name"];
        var TransactionQID = row["TransactionQID"];
        var SID = row["SID"];
        var ProductQID = row["ProductQID"];
        //let ProductQID_iUID = row["ProductQID_iUID"];
        let ExtraCost = row["ExtraCost"];
        let Value = row["Value"];
        //let BatchLot = row['BatchLot'];
        // let TotalQuantity = row["TotalQuantity"];
        let TransactionQID_iUID = row["TransactionQID_iUID"];
        let ImpactQID_Name = row["ImpactQID_Name"];
        let DateTime = row["DateTime"];
        let ProductQID_iUID = row["ProductQID_iUID"];
        let ProductQID_Name = row["ProductQID_Name"];
        let BatchLot = row["BatchLot"];
        let TotalQuantity = row["TotalQuantity"];
        let Quantity = row["Quantity"];
        let LocalImpactUnitCost = row["LocalImpactUnitCost"];

        rowdetails += '<tr class="align-content-center"  id="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';


        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ProductQID_iUIDField">' + TransactionQID_iUID + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ExtraCostField">' + ProductQID_iUID + ' - ' + ProductQID_Name + ' - ' + '<br>' + BatchLot + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ValueField">' + WarehouseQID_Name + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-TotalQuantityField">' + LocalImpactUnitCost + '</td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + WarehouseQID + '|' + TransactionQID + '|' + SID + '|' + ProductQID + '|' + LocalImpactUnitCost + '" onclick="GetProductinfo(this.name);" ><i class="ti-pencil-alt"></i></a>';

        //rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + WarehouseQID + ',' + TransactionQID + ',' + SID + ',' + ProductQID + ',' + LocalImpactUnitCost + '" onclick= GetProductinfo(this.name);"' + '"<class="ti-pencil-alt"></i></a>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tableTransaction_Products_local').append(rowdetails);

}
function GetProductinfo(Argu) {


    var Argus = Argu.split('|', 5);
    let WarehouseQID = Argus[0];
    let TransactionQID = Argus[1];
    let SID = Argus[2];
    let ProductQID = Argus[3];
    let LocalUnitCost = parseFloat(Argus[4].replace(/[^0-9.]/g, ''));

    // تحويل النص إلى رقم عشري
    //$('#inputhiddenWarehouse').val(WarehouseQID);
    //$('#inputhiddenTransaction').val(TransactionQID);
    //$('#inputhiddenSID').val(SID);
    //$('#inputhiddenProductQID').val(ProductQID);
    $('#Inputunitcost').val(LocalUnitCost).trigger('input').trigger('change');
    $('#transactionModal').modal('hide');
   
}
//function Upd_UnitCost() {
//    let LocalUnitCost =  $('#inputhiddenLocalUnitCost').val();

//    $('#Inputunitcost').val(LocalUnitCost);
//    $('#transactionModal').modal('hide');
//}
//function Upd_UnitCost() {
//    let LocalUnitCost = $('#inputhiddenLocalUnitCost').val();
//    // Remove commas and ensure the value is properly formatted


//    $('#Inputunitcost').val(LocalUnitCost).trigger('change');
//}
function InitLocalBalances() {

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
 
                SelectTransactionsCommands();
                TransactionProducts_Qry();
              //  showTransactionGrid();
           
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

