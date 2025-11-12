jQuery(window).ready(
    function () {
        InitTransaction_Delivery();
    }
);



//Qry
function Transaction_Delivery_Qry(Argu) {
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

    var Argus = Argu.split(',', 2);
    $('#inputhiddenRegister').val(Argus[0]);
    $('#inputhiddenTransaction').val(Argus[1]);

    let RegisterQID = Argus[0]
    let TransactionQID = Argus[1]

    argument.push(RegisterQID);//0


    argument.push(TransactionQID);//1

    let SID = jQuery('#inputSID').val();

    argument.push('');//2

    argument.push('');//3
    argument.push('');//4
    argument.push('');//5

    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Transaction_Delivery.asmx/POS_Transaction_Deliveries_Sp_Qry";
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
                ViewTransaction_Delivery(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Delivery", "before");
            }
        });


}

/*
function ShowTransaction_Delivery(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyTransaction_Extra_Costs').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransaction_Extra_Costs", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";


    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var WarehouseQID = row["WarehouseQID"];
        var WarehouseQID_Name = row["WarehouseQID_Name"];
        var TransactionQID = row["TransactionQID"];
        var TransactionQID_Description = row["TransactionQID_Description"];
        var SID = row["SID"];
       
        var ImpactQID_Name = row["ImpactQID_Name"];
        var Description = row["Description"];
        var IsConfirmed = row["IsConfirmed"];


        rowdetails += '<tr class="align-content-center" id="' + WarehouseQID + '-' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-DateTimeField">' + DateTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-ImpactWarehouseQID_NameField">' + ImpactWarehouseQID_Name + ' / ' + WarehouseQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-ImpactQID_NameField">' + ImpactQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + WarehouseQID + ',' + iQID + '" onclick="Transaction_Extra_Costs_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        if (IsConfirmed === true || IsConfirmed === 'True')
            rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" disabled ><i class="ti-trash"></i></button>';
        else
            rowdetails += '<button id ="' + iQID + '-delbtn" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + WarehouseQID + ',' + iQID + '" onclick="Transaction_Extra_Costs_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        rowdetails += '<a href="/Warehouses/Transaction_Extra_Costs_Print/' + WarehouseQID + '/' + iQID + '" target="_blank" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2"><i class="icon-printer"></i></a>';

        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyTransaction_Extra_Costs').append(rowdetails);

}
*/

function Transaction_Delivery_Insert() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var RegisterQID = jQuery('#inputhiddenRegister').val();
    var TransactionQID = jQuery('#inputhiddenTransaction').val();

    var argument = [];

    argument.push(RegisterQID); //iQID 0
    argument.push(TransactionQID); //iQID 1
    let SID = jQuery('#inputSID').val();
    argument.push(SID); //2


    let CashierQID = jQuery('#selectCashierQID').val();
    argument.push(CashierQID); //3

    let DeliveryManQID = jQuery('#selectDeliveryManQID').val();
    argument.push(DeliveryManQID);//4

    let DateTimes = jQuery('#inputDateTimes').val();
    argument.push(''); //5

    let Notes = jQuery('#textareaNotes').val();
    argument.push(Notes); //6


    let Signed = '';
    if ($("#checkboxSigned").is(':checked'))
        Signed = true;
    else
        Signed = false;
    argument.push(Signed);//7


    let SignedBy = jQuery('#inputSignedBy').val();
    argument.push(SignedBy); //8


    let Received = '';
    if ($("#checkboxReceived").is(':checked'))
        Received = true;
    else
        Received = false;
    argument.push(Received);//9


    let ReceivedBy = jQuery('#inputReceivedBy').val();
    argument.push(ReceivedBy); //10

    let ReceivedDate = jQuery('#inputReceivedDate').val();
    argument.push(ReceivedDate); //11

    let ReceivingNotes = jQuery('#textareaReceivingNotes').val();
    argument.push(ReceivingNotes); //12

    let Inspected = '';
    if ($("#checkboxInspected").is(':checked'))
        Inspected = true;
    else
        Inspected = false;
    argument.push(Inspected);//7

    let InspectedBy = jQuery('#inputInspectedBy').val();
    argument.push(InspectedBy); //14

    let InspectedDate = jQuery('#inputInspectedDate').val();
    argument.push(InspectedDate); //15

    let InspectedNotes = jQuery('#textareaInspectedNotes').val();
    argument.push(InspectedNotes); //16

    let IsFinished = '';
    if ($("#checkboxIsFinished").is(':checked'))
        IsFinished = true;
    else
        IsFinished = false;
    argument.push(IsFinished);//17

    if (Received === false && IsFinished === true) {
        alert('You cannot finish the transaction until the order is received.');
    }

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    if (SID === '') {
        srv = "/iServices/Core/Pos/Transaction_Delivery.asmx/POS_Transaction_Deliveries_Sp_Ins";
        alert('Inserted Successfully');

    }
    else {
        srv = "/iServices/Core/Pos/Transaction_Delivery.asmx/iPos_Transaction_Deliveries_Sp_Upd";
        alert('Updated Successfully');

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
               
                Transaction_Delivery_Qry();
                jQuery('#btnSave').hide();
                if (SID === '') {
                    alert('Inserted Successfully');
                }
                else {
                    alert('Updated Successfully');

                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Delivery", "before");
              
            }
        }
    );

}




//isert or update 
//view
function ViewTransaction_Delivery(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    //let stringRow = JSON.stringify(rows.iData[0]);
    // let row = JSON.parse(stringRow);
    let row = rows.iData[0];

    let RegisterQID = row["RegisterQID"];
    let TransactionQID = row["TransactionQID"];
    let SID = row["SID"]
    let CashierQID = row["CashierQID"];
    let CashierQID_Name = row["CashierQID_Name"];
    let DeliveryManQID = row["DeliveryManQID"];
    let DeliveryManQID_Name = row["DeliveryManQID_Name"];
    let DateTimes = row["DateTime"];
    let Notes = row["Notes"];
    let Signed = row["Signed"];
    let SignedBy = row["SignedBy"];
    let Received = row["Received"];
    let ReceivedBy = row["ReceivedBy"];
    let ReceivedDate = row["ReceivedDate"];
    let ReceivingNotes = row["ReceivingNotes"];
    let Inspected = row["Inspected"];
    let InspectedBy = row["InspectedBy"];
    let InspectedDate = row["InspectedDate"];
    let InspectionNotes = row["InspectionNotes"];
    let IsFinished = row["IsFinished"];

    ///var Value = row["Value"];

    $('#inputhiddenRegister').val(RegisterQID);
    $('#inputhiddenTransaction').val(TransactionQID);
    $('#inputSID').val(SID);
    if (CashierQID !== '') {
        jQuery('#optgroupCashierQIDoption').html('');
        jQuery('#optgroupCashierQIDoption').append('<option value="' + CashierQID + '">' + CashierQID_Name + '</option>');
        $('#selectCashierQID').val(CashierQID);
    }
    if (DeliveryManQID !== '') {
        jQuery('#optgroupDeliveryManQIDoption').html('');
        jQuery('#optgroupDeliveryManQIDoption').append('<option value="' + DeliveryManQID + '">' + DeliveryManQID_Name + '</option>');
        $('#selectDeliveryManQID').val(DeliveryManQID);
    }

    $('#inputDateTimes').val(DateTimes);
    $('#textareaNotes').val(Notes);

    if (Signed === true || Signed === 'True')
        $("#checkboxSigned").prop("checked", true);
    else
        $("#checkboxSigned").prop("checked", false);

    $('#inputSignedBy').val(SignedBy);

    if (Received === true || Received === 'True')
        $("#checkboxReceived").prop("checked", true);
    else
        $("#checkboxReceived").prop("checked", false);


    $('#inputReceivedBy').val(ReceivedBy);
    $('#inputReceivedDate').val(ReceivedDate);
    $('#textareaReceivingNotes').val(ReceivingNotes);
    if (Inspected === true || Inspected === 'True')
        $("#checkboxInspected").prop("checked", true);
    else
        $("#checkboxInspected").prop("checked", false);
    $('#inputInspectedBy').val(InspectedBy);
    $('#inputInspectedDate').val(InspectedDate);
    $('#textareaInspectionNotes').val(InspectionNotes);
    if (IsFinished === true || IsFinished === 'True')
        $("#checkboxIsFinished").prop("checked", true);
    else
        $("#checkboxIsFinished").prop("checked", false);







}


//clear

//init
function InitTransaction_Delivery() {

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
                selectDeliveryManCommands();
                // TransactionsQRY();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function NewTransaction_Deliveries() {
    $('#FormLbl').text('Insert & Update');
    cleardata();


}

function TransactionsQRY() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;
    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);
    let iSID = jQuery('#inputiSID').val();

    var argument = [];

    argument.push('');//0
    argument.push('');//1
    argument.push('');//2
    argument.push('');//3
    argument.push('');//4
    argument.push('');//5
    argument.push('');//6
    argument.push('');//7
    argument.push('');//8
    argument.push('');//9
    argument.push('');//10
    argument.push('');//11
    argument.push('');//12
    argument.push('');//13
    argument.push('');//14
    argument.push('');//15
    argument.push('');//16
    argument.push('');//17
    argument.push('');//18
    argument.push('');//Top
    let where = '[iSID] = \'' + iSID + '\'';
    argument.push(where);//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Transactions.asmx/POS_Transactions_Sp_Qry";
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
//                selectDeliveryManCommands();
                ResultTransactionQRY(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectTransactionQID", "after");
            }
        });




}

function ResultTransactionQRY(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#div-TransactionData", "before");
        return;
    }
    var row = rows.iData[0];
    var RegisterQID = row["RegisterQID"];
    var TransactionQID = row["TransactionQID"];
    let iVID = row["iVID"];
    let DateTime = row["DateTime"];
    let StoreQID_Name = row["StoreQID_Name"];
    let RegisterQID_Name = row["RegisterQID_Name"];
    let ReceiptQID_Name = row["ReceiptQID_Name"];
    let WarehouseQID_Name = row["WarehouseQID_Name"];
    let CashierQID_Name = row["CashierQID_Name"];
    let Total = row["Total"];
    let LocalItemTaxes = row["LocalItemTaxes"];
    let LocalItemTotal = row["LocalItemTotal"];
    let CustomerQID_Name = row["CustomerQID_Name"];
    let iSID = row["iSID"];

    ///var Value = row["Value"];

    $('#inputhiddenRegister').val(RegisterQID);
    $('#inputhiddenTransaction').val(TransactionQID);

    $('#inputiViD').val(iVID);
    $('#inputDateTime').val(DateTime);
    $('#inputStoreName').val(StoreQID_Name);
    $('#inputRegisterName').val(RegisterQID_Name);
    $('#inputReceiptName').val(ReceiptQID_Name);
    $('#inputWarehouseName').val(WarehouseQID_Name);
    $('#inputCashierName').val(CashierQID_Name);
    $('#inputTotal').val(Total);
    $('#inputLocalItemTaxes').val(LocalItemTaxes);
    $('#inputLocalItemTotal').val(LocalItemTotal);
    $('#inputCustomerName').val(CustomerQID_Name);
    $('#inpISID').val(iSID);
    //$('#inputTransactionValue').text(Value);
    Transaction_Delivery_Qry(RegisterQID + ',' + TransactionQID);




}


function selectDeliveryManCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadDeliveryManQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadDeliveryManQID").addClass(["d-none"]);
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
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Delivery_men.asmx/POS_Delivery_Men_Sp_Qry";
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
                initDeliveryManCommands(response.d);
                $("#loadDeliveryManQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectDeliveryManQID", "after");
            }
        });


}

function initDeliveryManCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupDeliveryManQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectDeliveryManQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupDeliveryManQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupDeliveryManQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let DeliveryManQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        DeliveryManQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupDeliveryManQIDoption').append(DeliveryManQIDoption);
    $("#selectDeliveryManQID").val('');
}
