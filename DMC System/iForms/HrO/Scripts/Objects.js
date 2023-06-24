jQuery(window).ready(
    function () {
        InitObjects();
    }
);

//hide image
function hideImage() {
    $('#imgDiv').hide();
    $('#imgurl').hide();
}

//hide attachment
function hideAtt() {
    $('#AttDiv').hide();
    $('#Attachmenturl').hide();
}

//QRY
function Objects_Qry() {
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
    argument.push('');//CurrencyQID

    let EmployeeQID = $('#SelectEmployeeQID').val();
    argument.push(EmployeeQID);//EmployeeQID,
    let LocationQID = $('#SelectLocationQID').val();
    argument.push(LocationQID);//LocationQID,
    let DepartmentQID = $('#SelectDepartmentQID').val();
    argument.push(DepartmentQID);//DepartmentQID,
    let CategoryQID = $('#SelectCategoryQID').val();
    argument.push(CategoryQID);//CategoryQID,
    let GroupQID = $('#SelectGroupQID').val();
    argument.push(GroupQID);//GroupQID,

    let Top = 'Top ' + $('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Objects.asmx/iHrO_Objects_Qry";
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
                ShowObjects(response.d);
                ShowObjectsResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divObjects_Grid", "before");
            }
        });

}
function ShowObjects(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyObjects').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divObjects_Grid", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Location = row["LocationQID_Name"];
        var Employee_Name = row["EmployeeQID_Name"];
        var Description = row["Description"];
        var Quantity = row["Quantity"];
        var Asset_Group = row["GroupQID_Name"];
                rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-LocationField">' + Location + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-Employee_NameField">' + Employee_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-Asset_GroupField">' + Asset_Group + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-QuantityField">' + Quantity + '</td>';
        
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Objects_View(this.name)" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Object_Delete(this.name)" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyObjects').append(rowdetails);

}
function ShowObjectsResults(result) {

    var rows = JSON.parse(result);

    var TotalRecord = jQuery('#btnTotalRecordsNo').html();
    jQuery('#btnTotalRecordsNo').html('');
    var Records = jQuery('#btnRecordsNo').html();
    jQuery('#btnRecordsNo').html('');
    var Result = jQuery('#btnResultOfRecords').html();
    jQuery('#btnResultOfRecords').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divObjects_Grid", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

//Save 
function Objects_Save() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let cred;
    cred = jQuery('#inputhiddenCredential').val();
    //cred = jQuery.parseJSON(cred);

    let jqVal = jQuery.parseJSON(cred);

    var arr = [];
    arr.push(jqVal.h);
    arr.push(jqVal.m);
    arr.push(jqVal.u);


    let argument = [];
    let iQID = $('#inputhiddeniQID').val();
    let event = '';

    if (iQID === '') {
        argument.push('');//iQID   0
        event = 'Insert';
    }
    else {
        argument.push(iQID);//iQID  0
        argument.push(iQID);//iQIDOld 1
        event = 'Update';
    }

    //argument.push('');//iQID   
    let iUID = $('#inputiUID').val();
    argument.push(iUID);//iUID,
    let Name = $('#inputName').val();
    argument.push(Name);//Name,
    let Description = $('#textareaDescription').val();
    argument.push(Description);//Description,

    ////
    if (iQID === '') {
        argument.push('');//Image,
    }
    else {
        let Image = $('imgsrc').attr('src');
        if (!Image) {
            let inputhiddenImagePath = $('#inputhiddenImagePath').val();
                       
            argument.push(inputhiddenImagePath);//Image,

        }
        else {
            argument.push(Image);//Image,
        }
;
    }

    if (iQID === '') {
        argument.push('');//Attachment,
    }
    else {

        let Attachment = $('Attsrc').attr('href');
        if (!Attachment) {
            let inputhiddenAttchPath = $('#inputhiddenAttchPath').val();
            argument.push(inputhiddenAttchPath);//Attachment,
        }
        else {
            argument.push(Attachment);//Attachment,
        }
        
    }
    

    let BuyDate = $('#inputFromDate').val();
    argument.push(BuyDate);//BuyDate,
    let SerialNumber = $('#inputSerialNumber').val();
    argument.push(SerialNumber);//SerialNumber,
    let ChassisNumber = $('#inputChassisNumber').val();
    argument.push(ChassisNumber);//ChassisNumber,

    let Quantity = $('#inputQuantity').val();
    argument.push(Quantity);//Quantity
    let Value = $('#inputValue').val();
    argument.push(Value);//Value,
    argument.push(0);//LocalValue,
    argument.push('');//CurrencyQID,

    let EmployeeQID = $('#SelectEmployeeQID').val();
    let HiddenEmployeeQID = $('#inputhiddenEmployeeQID').val();
    if (EmployeeQID === '') {
        if (HiddenEmployeeQID === '') {
            AlertDissmissalText("Empty Value", "Danger", "#SelectEmployeeQID", "before");
            return;
        }
        else {
            argument.push(HiddenEmployeeQID);//EmployeeQID
        }
    }
    else {
        argument.push(EmployeeQID);//EmployeeQID
    }

    let LocationQID = $('#SelectLocationQID').val();
    let hiddenLocationQID = $('#inputhiddenLocationQID').val();
    if (LocationQID === '') {
        if (hiddenLocationQID === '') {
            AlertDissmissalText("Empty Value", "Danger", "#SelectLocationQID", "before");
            return;
        }
        else {
            argument.push(hiddenLocationQID);//
        }
    }
    else {
        argument.push(LocationQID);//LocationQID,
    }

    let DepartmentQID = $('#SelectDepartmentQID').val();
    let hiddenDepartmentQID = $('#inputhiddenDepartmentQID').val();
    if (DepartmentQID === '') {
        argument.push($('#inputhiddenDepartmentQID').val());//
    }
    else {
        argument.push(DepartmentQID);//DepartmentQID,
    }

    let CategoryQID = $('#SelectCategoryQID').val();
    let hiddenCategoryQID = $('#inputhiddenCategoryQID').val();
    if (CategoryQID === '') {
        if (hiddenCategoryQID === '') {
            AlertDissmissalText("Empty Value", "Danger", "#SelectCategoryQID", "before");
            return;
        }
        else {
            argument.push(hiddenCategoryQID);//
        }
    }

    else {
        argument.push(CategoryQID);//CategoryQID,
    }


    let GroupQID = $('#SelectGroupQID').val();
    let hiddenGroupQID = $('#inputhiddenGroupQID').val();
    if (GroupQID === '') {
        if (hiddenGroupQID === '') {
            AlertDissmissalText("Empty Value", "Danger", "#SelectGroupQID", "before");
            return;
        }
        else {

            argument.push(hiddenGroupQID);//GroupQID,
        }
    }
    else {
       
        argument.push(GroupQID);//GroupQID,
    }
    argument.push('');//FAQID,
    argument.push(false);//OutOfService,
    let OutDate = $('#inputOutDate').val();
    argument.push(OutDate);//OutDate,

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/HrO/Objects.asmx/iHrO_Objects_Ins";
    }
    else {
        srv = "/iServices/Core/HrO/Objects.asmx/iHrO_Objects_upd";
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
                ViewObjects(response.d);
                if (iQID === '') ShowNewObjects(response.d);
                else { UpdateObjectRow(argument); }
                if (event === 'Insert') AlertDissmissalText('Object Saved Successfully!', "Success", "#divObjects_Grid", "before");
                else AlertDissmissalText('Object Updated Successfully!', "Success", "#divObjects_Grid", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divObjects_Grid", "before");
            }
        });

}

function UpdateObjectRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddeniQID').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');


    var iUID = row[2];
    var Name = row[3];
    var Description = row[4];

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(Name);
    UpdRow.find('#' + iQID + '-DescriptionField').text(Description);
   UpdRow.find('#' + iQID + '-QuantityField').text(Description);

}

function Objects_View(iQID) {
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
    argument.push(iQID);//iQID   
    argument.push('');//CurrencyQID
    argument.push('');//EmployeeQID
    argument.push('');//LocationQID
    argument.push('');//DepartmentQID
    argument.push('');//CategoryQID
    argument.push('');//GroupQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Objects.asmx/iHrO_Objects_Qry";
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
                ViewObjects(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divObjects_Grid", "before");
            }
        });

}
function ViewObjects(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divObjects_Grid", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let Description = row["Description"];
    let BuyDate = row["BuyDate"];
    let SerialNumber = row["SerialNumber"];
    let ChassisNumber = row["ChassisNumber"];
    let Value = row["Value"];
    let Quantity = row["Quantity"];
    let LocalValue = row["LocalValue"];
    let CurrencyQID = row["CurrencyQID"];
    let EmployeeQID = row["EmployeeQID"];
    let LocationQID = row["LocationQID"];
    let DepartmentQID = row["DepartmentQID"];
    let CategoryQID = row["CategoryQID"];
    let GroupQID = row["GroupQID"];
    let FAQID = row["FAQID"];
    let OutOfService = row["OutOfService"];
    let OutDate = row["OutDate"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    let image = row["Image"];
    if (image === '') {
        image = "/iForms/HrO/Objects/Images/DefultImage.png";
    }
    let EmployeeQID_Name = row["EmployeeQID_Name"];
    let Attachment = row["Attachment"];

    $('#fileUploadContianer').html('');
    $("#filesTab").removeClass(["disabled"]);

    let path = window.location.href.split('/');
    let ReferenceModule = path[path.length - 2] + '-' + path[path.length - 1];
    let cred = jQuery('#inputhiddenCredential').val().replaceAll('"', "|");

    let uploadIfame = `<iframe class="embed-responsive-item" src="/iComponents/File_Upload?parmams=ReferenceID:|${iUID}|,ReferenceModule:|${ReferenceModule}|,SourceQID1:|${iQID}|,SourceQID2:null,SourceQID3:null,SourceSID:null,SourceID:null,iAccountQID:|${iAccountQID}|&cred=${cred}&ReferenceDate=${BuyDate}"
                            width="100%" height="750px"
                        ></iframe>`;
    $('#fileUploadContianer').append(uploadIfame);

    $('#imgDiv').show();
    $('#imgurl').show();

    $('#AttDiv').show();
    $('#Attachmenturl').show();

    $("#imgsrc").attr("src", image);
    $("#Attsrc").attr("href", Attachment);

    $('#inputhiddenAttchPath').val(Attachment);
    $('#inputhiddenImagePath').val(image);

    $('#inputhiddeniQID').val(iQID);
    $('#EmployeeName').val(EmployeeQID_Name);

    //basictab
    $('#textareaDescription').val(Description);
    $('#inputName').val(Name);
    $('#inputiUID').val(iUID);
    $('#inputFromDate').val(BuyDate);
    $('#inputOutDate').val(OutDate);
    $('#inputSerialNumber').val(SerialNumber);
    $('#inputChassisNumber').val(ChassisNumber);
    $('#inputiAccountQID').val(iAccountQID);
    $('#inputValue').val(Value);
    $('#inputQuantity').val(Quantity);
    
    $('#inputhiddenEmployeeQID').val(EmployeeQID);
    $('#inputhiddenLocationQID').val(LocationQID);

    $('#inputhiddenDepartmentQID').val(DepartmentQID);
    $('#inputhiddenCategoryQID').val(CategoryQID);
    $('#inputhiddenGroupQID').val(GroupQID);

    //systemtab

    jQuery('#labeliQID').text(iQID);

    //trackingtab
    jQuery('#labeliAccountQID').text(iAccountQID);
    jQuery('#labeliEntry').text(iEntry);
    jQuery('#labeliEntryTime').text(iEntryTime);
    jQuery('#labeliEntrySystem').text(iEntrySystem);
    jQuery('#labeliEntryDevice').text(iEntryDevice);
    jQuery('#labeliModify').text(iModify);
    jQuery('#labeliModifyTime').text(iModifyTime);
    jQuery('#labeliModifySystem').text(iModifySystem);
    jQuery('#labeliModifyDevice').text(iModifyDevice);

}

function ShowNewObjects(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divObjects_Grid", "before");
        return;
    }

    var rownumber = '*';

    var newrowdetailDetails = '';

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        let Description = row["Description"];
        let Quantity = row["Quantity"];

        newrowdetailDetails += '<tr class="align-content-center bg-success text-white"  id="' + iQID + '-tr">';
        newrowdetailDetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetailDetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetailDetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetailDetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Description + '</td>';
        newrowdetailDetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Quantity + '</td>';
        newrowdetailDetails += '<td class="text-center">';
        //table row Controls
        newrowdetailDetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Objects_View(this.name)" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetailDetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Object_Delete(this.name)" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetailDetails += '</td>';

        newrowdetailDetails += '</tr>';
    }

    $('#tbodyObjects').prepend(newrowdetailDetails);

}

//Delete 
function Object_Delete(iQID) {
    let inputhiddeniQID = iQID;
    $('#inputhiddeniQID').val(inputhiddeniQID);
}
function Object_Delete_confirm() {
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


    let iQID = $('#inputhiddeniQID').val();


    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HrO/Objects.asmx/iHrO_Objects_del";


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
                Objects_Qry();
                $('#inputhiddeniQID').val('');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCategories", "before");
            }
        });

}

//clear
function clearform() {
    $('#fileUploadContianer').html('');
    $("#filesTab").addClass(["disabled"]);

    $('#inputhiddeniQID').val('');
    $('#inputiUID').val('');
    $('#inputName').val('');
    $('#textareaDescription').val('');
    $('#inputFromDate').val('');
    $('#inputSerialNumber').val('');
    $('#inputChassisNumber').val('');
    $('#inputValue').val(0);
    $('#inputQuantity').val(0);
    $('#inputOutDate').val('');
    $('#inputhiddeniQID').val('');

    $('#inputImage').next('label').html('Choose file');
    $('#inputAttachment').next('label').html('Choose file');

    $('#inputhiddenEmployeeQID').val('');
    $('#inputhiddenLocationQID').val('');
    $('#inputhiddenDepartmentQID').val('');
    $('#inputhiddenCategoryQID').val('');
    $('#inputhiddenGroupQID').val('');
}

//init
function InitObjects() {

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
                Objects_Qry();

                Employees_Qry();
                Locations_Qry();
                Departments_Qry();

                Groups_Qry();
                Categories_Qry();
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

    let ObjectQID = $('#inputhiddeniQID').val();
    let iAccountQID = $('#inputiAccountQID').val();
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

    for (var i = 0; i < n; i++){
        data.append("UploadImage", files[i]);
    }

    let srv = "/iServices/Core/HrO/Objects.asmx/UploadImage";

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

    let ObjectQID = $('#inputhiddeniQID').val();
    let iAccountQID = $('#inputiAccountQID').val();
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

    let srv = "/iServices/Core/HrO/Objects.asmx/UploadAttachment";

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