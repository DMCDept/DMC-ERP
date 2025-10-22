jQuery(window).ready(
    function () {
        InitTransaction_Delivery();
    }
);

//Qry

function GetCurrentEmployee() {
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
    argument.push(''); //ContactQID
    argument.push(''); //JobQID
    argument.push(''); //LocationQID
    argument.push(''); //DepartmentQID
    argument.push(''); //CurrencyQID
    argument.push(''); //ClassQID
    argument.push(''); //CategoryQID
    argument.push(''); //DivisionQID
    argument.push(''); //SectorQID
    argument.push(''); //SectionQID
    argument.push(''); //GroupQID
    argument.push(''); //iAccountQID
    argument.push(''); //iUser
    argument.push(''); //iMessage
    argument.push(''); //iMessageText
    argument.push(''); //Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push(''); //Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Employees.asmx/iHrE_CurrenEmployee_Sp_Qry";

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
                GetEmployee(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRequest", "before");
            }
        });
}

function GetEmployee(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divRequest", "before");
        return;
    }

    if (rows.iData.length === 0) {
        $('#AuthorizationModal').modal('show');
    }

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        var iQID = row["iQID"];
        var ContactQID = row["ContactQID"];
        var ContactQID_Name = row["ContactQID_Name"];

        let employee = $('#inputhiddenEmployee').val();

        Delivery_Men_View(ContactQID_Name)


    }
}
function Delivery_Men_View(ContactQID_Name) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];


    argument.push('');//iQID
    argument.push('');//Top
    let where = `Name = '${ContactQID_Name}'`;
    argument.push(where);//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Delivery_Men.asmx/POS_Delivery_Men_Sp_Qry";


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
              
                    ViewDelivery_Men(response.d);
              
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divDelivery_Men", "before");
            }
        });


}
function ViewDelivery_Men(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    //let stringRow = JSON.stringify(rows.iData[0]);
    //let row = JSON.parse(stringRow);
    if (!rows.iData || rows.iData.length === 0) {
        AlertDissmissalText("No data found", "Warning", "#divSkillTypes", "before");
        return;
    }
    let row = rows.iData[0];

    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let Birthdate = row["Birthdate"];

    let IsActive = row["IsActive"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    $('#inputhiddenDeliveryManQID').val(iQID)
    Transaction_Delivery_Qry();

}

function Transaction_Delivery_Qry() {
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



    argument.push('');//0


    argument.push('');//1

    //let SID = jQuery('#inputSID').val();

    argument.push('');//2

    argument.push('');//3

    let DeliveryManQID = $('#inputhiddenDeliveryManQID').val()
    argument.push(DeliveryManQID);//4
    argument.push('');//5

    argument.push('');//Top 
    let Where = `type = 'Sales'`
    argument.push(Where);//Where
    //let Keyword = $('#inputKeyword').val();
    //argument.push(Keyword);//Keyword
    let Keyword = '%' + jQuery('#inputKeyword').val() + '%';//Keyword
    if (faltyValue(Keyword))
        argument.push('');
    else
        argument.push(Keyword);
    argument.push('Order By DateTime Desc');//Order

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
                ViewTransaction_DeliveryTb(response.d);
                selectDeliveryManCommands();
               // ResultTransactionQRY(response.d);


            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Delivery", "before");
            }
        });


}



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
    var CashierQID = $('#inputhiddenCashier').val();
   // var Notes = $('#inputhiddenCashier').val();

    var argument = [];

    argument.push(RegisterQID); //iQID 0
    argument.push(TransactionQID); //iQID 1
    let SID = 0;// jQuery('#inputSID').val();
    argument.push(SID); //2


    //let CashierQID = jQuery('#selectCashierQID').val();
    argument.push(CashierQID); //3

    let DeliveryManQID = jQuery('#inputhiddenDeliveryManQID').val();
    argument.push(DeliveryManQID);//4

    let DateTimes = $('#inputReceivedDate').val();
    argument.push(DateTimes); //5

    let Notes = jQuery('#inputhiddenNotes').val();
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
                $('#inputhiddenRegister').val('');
                $('#inputhiddenTransaction').val('');
                $('#inputhiddenCashier').val('');
                //$('#inputhiddenNotes').val('');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Delivery", "before");
            }
        }
    );

}


function ViewTransaction_DeliveryTb(result) {
    var rows = JSON.parse(result);
    jQuery('#importLogTbody').html('');
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    //let stringRow = JSON.stringify(rows.iData[i]);
    //let row = JSON.parse(stringRow);

    jQuery('#importLogTbody').html('');

    var rownumber = 1;

    console.log("Sample Row:", rows.iData[0]);
    console.log("All keys in row:", Object.keys(rows.iData[0]));


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let RegisterQID = row["RegisterQID"];
        let TransactionQID = row["TransactionQID"];
        let SID = row["SID"]
        let iSID = row["iSID"]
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
        let CustomerQID_Name = row["CustomerQID_Name"];
        let SalesmanQID_Name = row["SalesmanName"];

        let RegisterQID_Nam = row["RegisterQID_Name"];
        let Status = row["Status"];
        let Note = row["Notes"];

        ///var Value = row["Value"];

        //$('#inputhiddenRegister').val(RegisterQID);
        //$('#inputhiddenTransaction').val(TransactionQID);
        //$('#inputhiddenCashier').val(CashierQID);
        //$('#inputhiddenNotes').val(Notes);
        //if (CashierQID !== '') {
        //    jQuery('#optgroupCashierQIDoption').html('');
        //    jQuery('#optgroupCashierQIDoption').append('<option value="' + CashierQID + '">' + CashierQID_Name + '</option>');
        //    $('#selectCashierQID').val(CashierQID);
        //}
        //if (DeliveryManQID !== '') {
        //    jQuery('#optgroupDeliveryManQIDoption').html('');
        //    jQuery('#optgroupDeliveryManQIDoption').append('<option value="' + DeliveryManQID + '">' + DeliveryManQID_Name + '</option>');
        //    $('#selectDeliveryManQID').val(DeliveryManQID);
        //}

        //$('#inputDateTimes').val(DateTimes);


        //$('#textareaNotes').val(Notes);

        //if (signed === true || signed === 'true')
        //    $("#checkboxsigned").prop("checked", true);
        //else
        //    $("#checkboxsigned").prop("checked", false);

        //$('#inputsignedby').val(signedby);

        //if (received === true || received === 'true')
        //    $("#checkboxreceived").prop("checked", true);
        //else
        //    $("#checkboxreceived").prop("checked", false);


        //$('#inputReceivedBy').val(ReceivedBy);
        //$('#inputReceivedDate').val(ReceivedDate);
        //$('#textareaReceivingNotes').val(ReceivingNotes);
        //if (Inspected === true || Inspected === 'True')
        //    $("#checkboxInspected").prop("checked", true);
        //else
        //    $("#checkboxInspected").prop("checked", false);
        //$('#inputInspectedBy').val(InspectedBy);
        //$('#inputInspectedDate').val(InspectedDate);
        //$('#textareaInspectionNotes').val(InspectionNotes);


        rowdetails += '<tr class="align-content-center" id="' + TransactionQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + TransactionQID + '-iUIDField">' + iSID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TransactionQID + '-iUIDField">' + CustomerQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TransactionQID + '-iUIDField">' + SalesmanQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TransactionQID + '-iUIDField">' + DateTimes + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TransactionQID + '-iUIDField">' + Status + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TransactionQID + '-iUIDField">' + Note + '</td>';

        rowdetails += '<td class="text-center">';
        ////table row Controls
        rowdetails += `
        <a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2"
           data-toggle="modal"
           data-target="#shipmentModal"
           data-isid="${row.iSID}"
           onclick="TransactionsQRY(this.dataset.isid)"
           title="View Details">
           <i class="ti-pencil-alt"></i>
        </a>`;


        //rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" ' +
        //    'data-toggle="modal" data-target="#shipmentModal" ' +
        //    'onclick="ResultTransactionQRY(' + row + ');" ' +
        //    'title="View Details">' +
        //    '<i class="ti-pencil-alt"></i></a>';

        //rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + TransactionQID + '" onclick="Activties_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        //rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Activties_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        ////end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';






    }
    $('#importLogTbody').append(rowdetails);
   // ResultTransactionQRY(result);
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
                // TransactionsQRY();
                GetCurrentEmployee();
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

function TransactionsQRY(iSID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;
    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);
    //let iSID = jQuery('#inputiSID').val();

    var argument = [];

    argument.push('');//0RegisterQID

    argument.push('');//1 TransactionQID

    argument.push('');//2 SID
    argument.push('');//3 CashierQID
    argument.push('');//4 DeliveryManQID
    argument.push('');//5 CurrencyQID

    argument.push('');//Top  6
    let Where = '[iSID] = \'' + iSID + '\'';
    argument.push(Where);//Where 7
    argument.push('');//Keyword 8
    argument.push('');//Order 9


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Transaction_Delivery.asmx/POS_Transaction_Deliveries_Sp_Qry";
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
            //    selectDeliveryManCommands();
                ResultTransactionQRY(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectTransactionQID", "after");
            }
        });

   


}

function ResultTransactionQRY(result)
{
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
    let iSID = row["iSID"];
    let DateTime = row["DateTime"];
    let StoreQID_Name = row["StoreQID_Name"];
    let RegisterQID_Name = row["RegisterQID_Name"];
    let ReceiptQID_Name = row["ReceiptQID_Name"];
    let WarehouseQID_Name = row["WarehouseQID_Name"];
    let CashierQID_Name = row["CashierQID_Name"];
    let CashierQID = row["CashierQID"];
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
    let Notes = row["Notes"];

    let Total = row["Total"];
    let LocalItemTaxes = row["LocalItemTaxes"];
    let LocalItemTotal = row["LocalItemTotal"];



    $('#inputhiddenCashier').val(CashierQID);
    $('#inputhiddenNotes').val(Notes);
    $('#inputhiddenRegister').val(RegisterQID);
    $('#inputhiddeniSID').val(iSID);
    $('#TopiSID').text(iSID);
    $('#inputhiddenTransaction').val(TransactionQID);

    //$('#inputiViD').val(iVID);
    //$('#inputDateTime').val(DateTime);
    //$('#inputStoreName').val(StoreQID_Name);
    //$('#inputRegisterName').val(RegisterQID_Name);
    //$('#inputReceiptName').val(ReceiptQID_Name);
    //$('#inputWarehouseName').val(WarehouseQID_Name);
    $('#inputCashierName').val(CashierQID_Name);
    //$('#inputTotal').val(Total);
    //$('#inputLocalItemTaxes').val(LocalItemTaxes);
    //$('#inputLocalItemTotal').val(LocalItemTotal);
    //$('#inputTransactionValue').text(Value);
  //  Transaction_Delivery_Qry(RegisterQID + ',' + TransactionQID);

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
