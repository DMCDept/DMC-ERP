jQuery(window).ready(
    function () {
        Initfix();
        
    }
);

///QRY
function Fixed_Assets_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    $("#Fixed_AssetsLoad").removeClass(["d-none"]);
    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//MethodQID,
    argument.push('');//CurrencyQID,
    argument.push('');//EmployeeQID,
    argument.push('');//LocationQID,
    argument.push('');//DepartmentQID,
    argument.push('');//CategoryQID,
    argument.push('');//GroupQID,
    argument.push('');//ParentQID,
    argument.push('');//DisposedReasonQID,
    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push('%' + Keyword + '%');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Fixed_Assets.asmx/iFxA_Fixed_Assets_Sp_Qry";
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
                $("#Fixed_AssetsLoad").addClass(["d-none"]);
                ShowFixed_AssetsQRY(response.d);
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}
function Depreciations_Qry(name) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    $("#Depreciations_Load").removeClass(["d-none"]);
    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push(name);//FAQID
    argument.push('');//SID,
    argument.push('');//MethodQID,
    argument.push('');//CurrencyQID,
    argument.push('');//EmployeeQID,
    argument.push('');//LocationQID
    argument.push('');//DepartmentQID,
    argument.push('');//CategoryQID,
    argument.push('');//GroupQID,
    //let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push('');//Top
    argument.push('');//Where
    //let Keyword = jQuery('#inputSearch').val();
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Fixed_Asset_Depreciations.asmx/iFxA_Fixed_Asset_Depreciations_Sp_Qry";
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
                $("#Depreciations_Load").addClass(["d-none"]);
                ShowDepreciationsQRY(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

function ShowDepreciationsQRY(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyDepreciations').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    var rowtable = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let FAQID = row["FAQID"];
        let ResidualValue = Number(row["ResidualValue"]).toFixed(2);
        let DatePart = row["DatePart"];
        let Date = row["Date"];
        let Value = Number(row["Value"]).toFixed(2);
        //var Value1 = Number(Value).toFixed(2);
        let DepreciationValue = Number(row["DepreciationValue"]).toFixed(2);
        let DepreciableValue = Number(row["DepreciableValue"]).toFixed(2);
        let BookValue = Number(row["BookValue"]).toFixed(2);

        //let ClassName = ClassQID_Name.substring(0, 15);

        rowdetails += '<tr class="align-content-center" id="' + FAQID + '-devremove">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + FAQID + '-DateField">' + Date + '</td>';
        rowdetails += '<td class="align-middle" id ="' + FAQID + '-DatePartField">' + DatePart + '</td>';
        rowdetails += '<td class="align-middle" id ="' + FAQID + '-ValueField">' + Value + '</td>';
        rowdetails += '<td class="align-middle" id ="' + FAQID + '-DepreciationValueField">' + DepreciationValue + '</td>';
        rowdetails += '<td class="align-middle" id ="' + FAQID + '-DepreciableValueField">' + DepreciableValue + '</td>';
        rowdetails += '<td class="align-middle" id ="' + FAQID + '-ResidualValueField">' + ResidualValue + '</td>';
        rowdetails += '<td class="align-middle" id ="' + FAQID + '-ResidualValueField">' + BookValue + '</td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + FAQID + '" onclick ="" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button  class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name=" ' + FAQID + '" onclick ="" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyDepreciations').append(rowdetails);
}



//function ShowTransferResults(result) {

//    var rows = JSON.parse(result);

//    var TotalRecord = jQuery('#btnTotalRecordsNo').html();
//    jQuery('#btnTotalRecordsNo').html('');
//    var Records = jQuery('#btnRecordsNo').html();
//    jQuery('#btnRecordsNo').html('');
//    var Result = jQuery('#btnResultOfRecords').html();
//    jQuery('#btnResultOfRecords').html('');

//    var msg = rows.iMessage;
//    var cls = rows.iClass;


//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#divSkills", "before");
//        return;
//    }

//    var tRecordsNo = rows.TotalRecordsNo;
//    var tRecords = rows.RecordsNo;
//    var tResult = rows.ResultOfRecords;


//    $('#btnTotalRecordsNo').append(tRecordsNo);
//    $('#btnRecordsNo').append(tRecords);
//    $('#btnResultOfRecords').append(tResult);

//}
function ShowFixed_AssetsQRY(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyFixedAssets').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    var rowtable = '';

        for (c = 0; c < rows.iData.length; ++c) {

            var row = rows.iData[c];
            let iQID = row["iQID"];
            let iUID = row["iUID"];
            let Name = row["Name"];
            let Method = row["Method"];
            let Value = row["Value"];
            let FirstDate = row["FirstDate"];
            
            //let ClassName = ClassQID_Name.substring(0, 15);

            rowdetails += '<tr class="align-content-center" id="' + iQID + '-devremove">';
            rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
            rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
            rowdetails += '<td class="align-middle" id ="' + iQID + '-ContactNameField">' + Name + '</td>';
            rowdetails += '<td class="align-middle" id ="' + iQID + '-SchoolIDField">' + Method + '</td>';
            rowdetails += '<td class="align-middle" id ="' + iQID + '-SchoolNameField">' + Value + '</td>';
            rowdetails += '<td class="align-middle" id ="' + iQID + '-CompanyNameField">' + FirstDate + '</td>';
            rowdetails += '<td class="text-center">';
            //table row Controls
            rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick ="getFXAData(this.name); Depreciations_Qry(this.name); " data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
            rowdetails += '<button  class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name=" ' + iQID + '" onclick ="DeleteFixed_Assets_get_IQID(this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
            rowdetails += '<button  class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick ="Depreciate_calc(this.name); "   type="button" ><i class="ti-pencil-alt"></i></a>';

            //end table row
            rowdetails += '</td>';

            rownumber++;
            rowdetails += '</tr>';
        }
        $('#tbodyFixedAssets').append(rowdetails);
    }
   
   


//
//function setOfServiceToTrue(name) {
//    let dat = name;
//    let namesplit = dat.split(',')
//    let ObjectQID = namesplit[0];
//    let SID = namesplit[1];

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
//    argument.push(ObjectQID);//ObjectQID,
//    argument.push(SID);//SID,
//    argument.push(true);//EmployeeQID,


//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/HrO/Transfer.asmx/iHrO_Transfer_Sp_OutOfService";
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
//                alert("true");
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#divSkills", "before");
//            }
//        });
//}
//function setOfServiceToFalse(name) {
//    let dat = name;
//    let namesplit = dat.split(',')
//    let ObjectQID = namesplit[0];
//    let SID = namesplit[1];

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
//    argument.push(ObjectQID);//ObjectQID,
//    argument.push(SID);//SID,
//    argument.push(false);//EmployeeQID,


//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/HrO/Transfer.asmx/iHrO_Transfer_Sp_OutOfService";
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
//                alert(response.d);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#divSkills", "before");
//            }
//        });
//}

//save

//function insert_Validation()
//{

//    let ContactQID = $('#SelectContact').val();
//    if (faltyValue(ContactQID)) {
//        AlertDissmissalText("Please Select Contact first.", "Warning", "#alertContacts", "before");
//        $('#SelectContact').focusin();
//        return;
//    }
//    insert_Students();
//}
function insert_Fixed_Assets() {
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
    let iQID = $('#inputhiddenFXAIQID').val();
    let event = '';
    if (iQID === '') {
        argument.push('');//iqid,0
        event = 'Insert';
    }
    else {
        
        argument.push(iQID);//iQID  2
        argument.push(iQID);//iQIDOld 3
        event = 'Update';
    }

    let iUID = $('#inputiUID').val();
    argument.push(iUID);// iUID,0

    let Name = $('#inputName').val();
    argument.push(Name);// Name,1

    let Description = $('#inputDescription').val();
    argument.push(Description);//Description,2

    let MethodQID = $('#SelectMethod').val();
    argument.push(MethodQID);//MethodQID,3

    let Method = $('#inputMethod').val();
    argument.push(Method);//Method,4

    let DatePart = $('#inputDatePart').val();
    argument.push(DatePart);//DatePart,5

    let Times = $('#inputTimes').val();
    argument.push(Times);//Times,6

    argument.push('');//CurrencyQID,7

    argument.push('');//Exchange,8

    argument.push('');//ExchangeValue,9

    let Value = $('#inputValue').val();
    argument.push(Value);//Value,10

    argument.push('');//LocalValue,11

    let ResidualValue = $('#inputResidualValue').val();
    argument.push(ResidualValue);//ResidualValue,12

    argument.push('');//LocalResidualValue,13

    let DepreciableValue = $('#inputDepreciableValue').val();
    argument.push(DepreciableValue);//DepreciableValue,14

    argument.push('');//LocalDepreciableValue,15

    let BookValue = $('#inputBookValue').val();
    argument.push(BookValue);//BookValue,16

    argument.push('');//LocalBookValue,17

    let DepreciatedValue = $('#inputDepreciatedValue').val();
    argument.push(DepreciatedValue);//DepreciatedValue,18

    let Depreciated = $('#inputDepreciated').val();
    argument.push(Depreciated);//Depreciated,19

    let FirstDate = $('#inputFirstDate').val();
    argument.push(FirstDate);//FirstDate,20

    let Image = $('#archiveImage').val();
    argument.push(Image);//Image,21

    let Attachment = $('#archiveAttachment').val();
    argument.push(Attachment);//Attachment,22

    let BuyDate = $('#inputBuyDate').val();
    argument.push(BuyDate);//BuyDate,23

    let SerialNumber = $('#inputSerialNumber').val();
    argument.push(SerialNumber);//SerialNumber,24

    let ChassisNumber = $('#inputChassisNumber').val();
    argument.push(ChassisNumber);//ChassisNumber,25

    let Quantity = $('#inputQuantity').val();
    argument.push(Quantity);//Quantity,26

    let EmployeeQID = $('#SelectEmployee').val();
    argument.push(EmployeeQID);//EmployeeQID,27

    let LocationQID = $('#SelectLocation').val();
    argument.push(LocationQID);//LocationQID,28

    let DepartmentQID = $('#SelectDepartment').val();
    argument.push(DepartmentQID);//DepartmentQID,29

    let CategoryQID = $('#SelectCategory').val();
    argument.push(CategoryQID);//CategoryQID,30

    let GroupQID = $('#SelectGroup').val();
    argument.push(GroupQID);//GroupQID,31

    let ParentQID = $('#SelectParent').val();
    argument.push(ParentQID);//ParentQID,32

    let Disposed = $('#inputDisposed').val();
    argument.push(Disposed);//Disposed,33

    let DisposedDate = $('#inputDisposedDate').val();
    argument.push(DisposedDate);//DisposedDate,34

    let DisposedReasonQID = $('#SelectDisposedReason').val();
    argument.push(DisposedReasonQID);//DisposedReasonQID,35
   

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/FxA/Fixed_Assets.asmx/iFxA_Fixed_Assets_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/FxA/Fixed_Assets.asmx/iFxA_Fixed_Assets_Sp_Upd";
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
               // $('#tbodyFixedAssets').html('');
                addFixed_Assets(response.d);
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divFixedAsset", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        }
    );
}

function Depreciate_calc(iQID) {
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
    
    if (iQID === '') {
        argument.push('');//iqid,0
    }
    else {
        argument.push(iQID);//iQID  2
    }


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "";
    srv = "/iServices/Core/FxA/Fixed_Asset_Depreciations.asmx/iFxA_Fixed_Assets_Sp_Depreciate";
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
                // $('#tbodyFixedAssets').html('');
                ShowDepreciationsQRY(response.d);
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divFixedAsset", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        }
    );
}


function addFixed_Assets(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyFixedAssets').html('');
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    var rowtable = '';

        for (c = 0; c < rows.iData.length; ++c) {

            var row = rows.iData[c];
            let iQID = row["iQID"];
            let iUID = row["iUID"];
            let Name = row["Name"];
            let Method = row["Method"];
            let Value = row["Value"];
            let FirstDate = row["FirstDate"];
            //let ClassName = ClassQID_Name.substring(0, 15);

            rowdetails += '<tr class="align-content-center" id="' + iQID + '-devremove">';
            rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
            rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
            rowdetails += '<td class="align-middle" id ="' + iQID + '-ContactNameField">' + Name + '</td>';
            rowdetails += '<td class="align-middle" id ="' + iQID + '-SchoolIDField">' + Method + '</td>';
            rowdetails += '<td class="align-middle" id ="' + iQID + '-SchoolNameField">' + Value + '</td>';
            rowdetails += '<td class="align-middle" id ="' + iQID + '-CompanyNameField">' + FirstDate + '</td>';
            rowdetails += '<td class="text-center">';
            //table row Controls
            rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick ="getFXAData(this.name); " data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
            rowdetails += '<button  class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name=" ' + iQID + '" onclick ="DeleteFixed_Assets_get_IQID(this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
            rowdetails += '<button  class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick ="Depreciate_calc(this.name); "   type="button" ><i class="ti-pencil-alt"></i></a>';
            //end table row
            rowdetails += '</td>';

            rownumber++;
            rowdetails += '</tr>';
        }
    $('#tbodyFixedAssets').append(rowdetails);
    }


//return Data
function getFXAData(name) {

    //var rows = JSON.parse(name);
    //let names = name;
    //let splitnames = names.split(",");
    //let objectQID = splitnames[0];
    //let SID = splitnames[1];

    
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

    argument.push(name);//iQID
    argument.push('');//MethodQID,
    argument.push('');//CurrencyQID,
    argument.push('');//EmployeeQID,
    argument.push('');//LocationQID,
    argument.push('');//DepartmentQID,
    argument.push('');//CategoryQID,
    argument.push('');//GroupQID,
    argument.push('');//ParentQID,
    argument.push('');//DisposedReasonQID,
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Fixed_Assets.asmx/iFxA_Fixed_Assets_Sp_Qry";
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
                clearForm();
                viewcalledData(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}
function viewcalledData(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        let Description = row["Description"];
        let MethodQID = row["MethodQID"];
        let Method = row["Method"];
        let DatePart = row["DatePart"];
        let Times = row["Times"];
        let CurrencyQID = row["CurrencyQID"];
        let Exchange = row["Exchange"];
        let ExchangeValue = row["ExchangeValue"];
        let Value = row["Value"];
        let LocalValue = row["LocalValue"];
        let ResidualValue = row["ResidualValue"];
        let LocalResidualValue = row["LocalResidualValue"];
        let DepreciableValue = row["DepreciableValue"];
        let LocalDepreciableValue = row["LocalDepreciableValue"];
        let BookValue = row["BookValue"];
        let LocalBookValue = row["LocalBookValue"];
        let DepreciatedValue = row["DepreciatedValue"];
        let Depreciated = row["Depreciated"];
        let FirstDate = row["FirstDate"];
        let Image = row["Image"];
        let Attachment = row["Attachment"];
        let BuyDate = row["BuyDate"];
        let SerialNumber = row["SerialNumber"];
        let ChassisNumber = row["ChassisNumber"];
        let Quantity = row["Quantity"];
        let EmployeeQID = row["EmployeeQID"];
        let LocationQID = row["LocationQID"];
        let DepartmentQID = row["DepartmentQID"];
        let CategoryQID = row["CategoryQID"];
        let GroupQID = row["GroupQID"];
        let ParentQID = row["ParentQID"];
        let Disposed = row["Disposed"];
        let DisposedDate = row["DisposedDate"];
        let DisposedReasonQID = row["DisposedReasonQID"];
        let iAccountQID = row["iAccountQID"];
        let iEntry = row["iEntry"];
        let iEntryTime = row["iEntryTime"];
        let iEntrySystem = row["iEntrySystem"];
        let iEntryDevice = row["iEntryDevice"];
        let iModify = row["iModify"];
        let iModifyTime = row["iModifyTime"];
        let iModifySystem = row["iModifySystem"];
        let iModifyDevice = row["iModifyDevice"];
        let ParentQID_Name = row["ParentQID_Name"];
        let CategoryQID_Name = row["CategoryQID_Name"];
        let GroupQID_Name = row["GroupQID_Name"];
        let iAccountQID_Name = row["iAccountQID_Name"];
        let CurrencyQID_Name = row["CurrencyQID_Name"];
        let DepartmentQID_Name = row["DepartmentQID_Name"];
        let EmployeeQID_iUID = row["EmployeeQID_iUID"];
        let LocationQID_Name = row["LocationQID_Name"];
        let DisposedReasonQID_Name = row["DisposedReasonQID_Name"];
        let MethodQID_Name = row["MethodQID_Name"];


        $("#vimages").attr('src', Image);
        
        $('#DLINK_ATT').attr('href', Attachment);
        $('#DLINK').attr('href', Image);
        $('#inputhiddenFXAIQID').val(iQID);
        $('#inputhiddeniAccountQID').val(iAccountQID);
        $('#inputiUID').val(iUID);
        $('#inputName').val(Name);
        $('#inputMethod').val(Method);
        $('#inputDatePart').val(DatePart);
        $('#inputTimes').val(Times);
        $('#inputDescription').val(Description);
        $('#inputValue').val(Value);
        $('#inputResidualValue').val(ResidualValue);
        $('#inputDepreciableValue').val(DepreciableValue);
        $('#inputBookValue').val(BookValue);
        $('#inputDepreciatedValue').val(DepreciatedValue);
        $('#inputDepreciated').val(Depreciated);
        $('#inputFirstDate').val(FirstDate);
        $('#inputBuyDate').val(BuyDate);
        $('#inputSerialNumber').val(SerialNumber);
        $('#inputChassisNumber').val(ChassisNumber);
        $('#inputQuantity').val(Quantity);
        $('#inputDisposed').val(Disposed);
        $('#inputDisposedDate').val(DisposedDate);

        let Methodoptions = '<option id="optgroupSelectedMethodoptions" value="' + MethodQID + '"  disapled>' + MethodQID_Name + '</option>\n';
        jQuery('#SelectMethod').append(Methodoptions);
        jQuery('#SelectMethod').val(MethodQID);
        $("#SelectMethod").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });

        let Parentoptions = '<option id="optgroupSelectedParentoptions" value="' + ParentQID + '"  disapled>' + ParentQID_Name + '</option>\n';
        jQuery('#SelectParent').append(Parentoptions);
        jQuery('#SelectParent').val(ParentQID);
        $("#SelectParent").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });

        let Employeeoptions = '<option id="optgroupSelectedEmployeeoptions" value="' + EmployeeQID + '"  disapled>' + EmployeeQID_iUID + '</option>\n';
        jQuery('#SelectEmployee').append(Employeeoptions);
        jQuery('#SelectEmployee').val(EmployeeQID);
        $("#SelectEmployee").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });

        let Locationoptions = '<option id="optgroupSelectedLocationoptions" value="' + LocationQID + '"  disapled>' + LocationQID_Name + '</option>\n';
        jQuery('#SelectLocation').append(Locationoptions);
        jQuery('#SelectLocation').val(LocationQID);
        $("#SelectLocation").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });

        let Departmentoptions = '<option id="optgroupSelectedDepartmentoptions" value="' + DepartmentQID + '"  disapled>' + DepartmentQID_Name + '</option>\n';
        jQuery('#SelectDepartment').append(Departmentoptions);
        jQuery('#SelectDepartment').val(DepartmentQID);
        $("#SelectDepartment").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });

        let Categoryoptions = '<option id="optgroupSelectedCategoryoptions" value="' + CategoryQID + '"  disapled>' + CategoryQID_Name + '</option>\n';
        jQuery('#SelectCategory').append(Categoryoptions);
        jQuery('#SelectCategory').val(CategoryQID);
        $("#SelectCategory").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });

        let Groupoptions = '<option id="optgroupSelectedGroupoptions" value="' + GroupQID + '"  disapled>' + GroupQID_Name + '</option>\n';
        jQuery('#SelectGroup').append(Groupoptions);
        jQuery('#SelectGroup').val(GroupQID);
        $("#SelectGroup").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });

        let DisposedReasonoptions = '<option id="optgroupSelectedDisposedReasonoptions" value="' + DisposedReasonQID + '"  disapled>' + DisposedReasonQID_Name + '</option>\n';
        jQuery('#SelectDisposedReason').append(DisposedReasonoptions);
        jQuery('#SelectDisposedReason').val(DisposedReasonQID);
        $("#SelectDisposedReason").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });

    }
}
// delete
function DeleteFixed_Assets_get_IQID(name) {
    
    $('#inputhiddenFXAIQIDdelete').val(name);

}

function Fixed_Assets_Delete() {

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
    let iqid = $('#inputhiddenFXAIQIDdelete').val();
    argument.push(iqid);//iQID,
   
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Fixed_Assets.asmx/iFxA_Fixed_Assets_Sp_Del";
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
                let SaveResponse = response.d;
                
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Fixed Assets, it is Already Used!', "Danger", "#addmesModal", "after");
                else {
                    jQuery('#' + iqid + '-devremove').remove();
                    var message = JSON.parse(response.d);
                    AlertDissmissalText(message.iMessage, message.iClass, "#divFixedAsset", "before");

                }
                $('#inputhiddenFXAIQIDdelete').val('');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}
//clear
function clearForm() {

    $("#vimages").attr('src', '');
    $('#DLINK_ATT').attr('href', '');
    $('#DLINK').attr('href', '');
    $('#inputhiddenFXAIQID').val('');
    $('#inputhiddeniAccountQID').val('');
    $('#inputiUID').val('');
    $('#inputName').val('');
    $('#inputMethod').val('');
    $('#inputDatePart').val('');
    $('#inputTimes').val('');
    $('#inputDescription').val('');
    $('#inputValue').val('');
    $('#inputResidualValue').val('');
    $('#inputDepreciableValue').val('');
    $('#inputBookValue').val('');
    $('#inputDepreciatedValue').val('');
    $('#inputDepreciated').val('');
    $('#inputFirstDate').val('');
    $('#archiveImage').val('');
    $('#archiveAttachment').val('');
    $('#inputBuyDate').val('');
    $('#inputSerialNumber').val('');
    $('#inputChassisNumber').val('');
    $('#inputQuantity').val('');
    $('#inputDisposed').val('');
    $('#inputDisposedDate').val('');


    jQuery('#SelectMethod').val('');
    $("#SelectMethod").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedMethodoptions").remove();

    jQuery('#SelectParent').val('');
    $("#SelectParent").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedParentoptions").remove();

    jQuery('#SelectEmployee').val('');
    $("#SelectEmployee").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedEmployeeoptions").remove();

    jQuery('#SelectLocation').val('');
    $("#SelectLocation").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedLocationoptions").remove();

    jQuery('#SelectDepartment').val('');
    $("#SelectDepartment").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedDepartmentoptions").remove();

    jQuery('#SelectCategory').val('');
    $("#SelectCategory").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedCategoryoptions").remove();

    jQuery('#SelectGroup').val('');
    $("#SelectGroup").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedGroupoptions").remove();

    jQuery('#SelectDisposedReason').val('');
    $("#SelectDisposedReason").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedDisposedReasonoptions").remove();


}
//function clearFilters() {
//    $('#inputSearch').val();
//    $('#SelectFilterCompany').trigger('change').val('');
//    $('#SelectFilterStudent').trigger('change').val('');
//    $('#SelectFilterSchool').trigger('change').val('');

//}
//init
function Initfix() {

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
                Fixed_Assets_Qry();
                //Depreciations_Qry();
                selectMethodQIDCommands();
                selectParentQIDCommands();
                SelectEmployeeQIDCommands();
                selectLocationCommands();
                selectDepartmentCommands();
                selectCategoryQIDCommands();
                selectGroupQIDCommands();
                selectDisposedReasonQIDCommands();
                //Schedule_Qry();
                //Location_Qry();
                //Currency_Qry();
                //Company_Qry();
                //Contract_Qry();
                //School_Qry();
                //Class_Qry();
                //Supervisor_Qry();
                //Department_Qry();
                ////Year_Qry();
                //Grades_Qry();
                //Category_Qry();
                //Division_Qry();
                //Sector_Qry();
                //Section_Qry();
                //Group_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

//image
function UploadImage() {

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);

    let data = new FormData();
    data.append("H", cred.h);
    data.append("M", cred.m);
    data.append("U", cred.u);

    let ObjectQID = $('#inputhiddenFXAIQID').val();
    let iAccountQID = $('#inputhiddeniAccountQID').val();
    if (ObjectQID === "")
        return;

    data.append("ObjectQID", ObjectQID);

    if (iAccountQID === "")
        return;

    data.append("iAccountQID", iAccountQID);

    let files = $("#inputImage").get(0).files;
    let n = $("#inputImage").get(0).files.length;

    if (files.length === 0)
        return;

    for (var i = 0; i < n; i++) {
        data.append("UploadImage", files[i]);
    }

    let srv = "/iServices/Core/FxA/Fixed_Assets.asmx/UploadImage";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: data,
            //contentType: "application/json; charset=utf-8",
            //dataType: "json",
            processData: false,
            contentType: false,
            //async: "true",
            //cache: "false",
            success: function (response) {
                alert("Image has been uploaded successfully.");
            },
            failure: function (response) {
                alert("Failed: " + response.d);
            }
        });
}
function UploadImage_table() {

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);

    let data = new FormData();
    data.append("H", cred.h);
    data.append("M", cred.m);
    data.append("U", cred.u);

    let ObjectQID = $('#inputhiddenFXAIQID').val();
    let iAccountQID = $('#inputhiddeniAccountQID').val();
    if (ObjectQID === "")
        return;

    data.append("ObjectQID", ObjectQID);

    if (iAccountQID === "")
        return;

    data.append("iAccountQID", iAccountQID);

    let files = $("#inputImage").get(0).files;
    let n = $("#inputImage").get(0).files.length;

    if (files.length === 0)
        return;

    for (var i = 0; i < n; i++) {
        data.append("UploadImage", files[i]);
    }

    let srv = "/iServices/Core/FxA/Fixed_Asset_Images.asmx/UploadImage";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: data,
            //contentType: "application/json; charset=utf-8",
            //dataType: "json",
            processData: false,
            contentType: false,
            //async: "true",
            //cache: "false",
            success: function (response) {
                alert("Image has been uploaded successfully.");
            },
            failure: function (response) {
                alert("Failed: " + response.d);
            }
        });
}


//Attachment
function UploadAttachment() {

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);

    let data = new FormData();
    data.append("H", cred.h);
    data.append("M", cred.m);
    data.append("U", cred.u);

    let ObjectQID = $('#inputhiddenFXAIQID').val();
    let iAccountQID = $('#inputhiddeniAccountQID').val();
    if (ObjectQID === "")
        return;

    data.append("ObjectQID", ObjectQID);

    if (iAccountQID === "")
        return;

    data.append("iAccountQID", iAccountQID);

    let files = $("#inputAttachment").get(0).files;
    let n = $("#inputAttachment").get(0).files.length;

    if (files.length === 0)
        return;

    for (var i = 0; i < n; i++) {
        data.append("UploadAttachment", files[i]);
    }

    let srv = "/iServices/Core/FxA/Fixed_Assets.asmx/UploadAttachment";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: data,
            //contentType: "application/json; charset=utf-8",
            //dataType: "json",
            processData: false,
            contentType: false,
            //async: "true",
            //cache: "false",
            success: function (response) {
                alert("Attachment has been uploaded successfully.");

            },
            failure: function (response) {
                alert("Failed: " + response.d);
            }
        });
}
function UploadAttachment_table() {

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);

    let data = new FormData();
    data.append("H", cred.h);
    data.append("M", cred.m);
    data.append("U", cred.u);

    let ObjectQID = $('#inputhiddenFXAIQID').val();
    let iAccountQID = $('#inputhiddeniAccountQID').val();
    if (ObjectQID === "")
        return;

    data.append("ObjectQID", ObjectQID);

    if (iAccountQID === "")
        return;

    data.append("iAccountQID", iAccountQID);

    let files = $("#inputAttachment").get(0).files;
    let n = $("#inputAttachment").get(0).files.length;

    if (files.length === 0)
        return;

    for (var i = 0; i < n; i++) {
        data.append("UploadAttachment", files[i]);
    }

    let srv = "/iServices/Core/FxA/Fixed_Asset_Attachments.asmx/UploadAttachment";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: data,
            //contentType: "application/json; charset=utf-8",
            //dataType: "json",
            processData: false,
            contentType: false,
            //async: "true",
            //cache: "false",
            success: function (response) {
                alert("Attachment has been uploaded successfully.");

            },
            failure: function (response) {
                alert("Failed: " + response.d);
            }
        });
}