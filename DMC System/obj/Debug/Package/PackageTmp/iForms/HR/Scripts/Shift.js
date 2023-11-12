jQuery(window).ready(
    function () {
        InitShift();
    }
);

//Qry
function Shift_Qry() {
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
    argument.push('');//TypeQID
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Shifts.asmx/HR_Att_Shift_Qry";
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
                ShowshiftResults(response.d);
                ShowShifts(response.d);
                //ViewSelectCommands(response.d);
                //$("#ShiftLoad").addClass(["d-none"]);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divShift", "before");
            }
        });


}
function ShowShifts(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyShifts').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divShift", "before");
        return;
    }

    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        //var TypeQID_Name = row["TypeQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        //rowdetails += '<td class="align-middle" id ="' + iQID + '-TypeQID_NameField">' + TypeQID_Name + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="updateShift(this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="deleteShift(this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyShifts').append(rowdetails);

}

function ShowshiftResults(result) {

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
        AlertDissmissalText(msg, cls, "#divShift", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}
//save
function saveOrUpdate() {
    if (jQuery('#inputhiddenShift').val() == null || jQuery('#inputhiddenShift').val() == '') {
        saveShift();
    }
    else {
        updateData();
    }
}
function saveShift() {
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

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name

    let Description = jQuery('#textareaDescription').val();
    argument.push(Description); //Description

    let Start = jQuery('#inputStart').val();
    argument.push(Start); //Start

    let Hours = jQuery('#inputHours').val();
    argument.push(Hours); //Hours

    let Flexible = '';
    if ($("#checkboxFlexible").is(':checked'))
        Flexible = true;
    else
        Flexible = false;
    argument.push(Flexible);//Flexible    
        

    let Late = jQuery('#inputLate').val();
    argument.push(Late); //Late

    let Early = jQuery('#inputEarly').val();
    argument.push(Early); //Early

    let inStart = jQuery('#inputInStart').val();
    argument.push(inStart); //InStart

    let InEnd = jQuery('#inputInEnd').val();
    argument.push(InEnd); //InEnd

    let OutStart = jQuery('#inputOutStart').val();
    argument.push(OutStart); //OutStart

    let OutEnd = jQuery('#inputOutEnd').val();
    argument.push(OutEnd); //OutEnd

    let Colour = jQuery('#inputColour').val();
    argument.push(Colour); //Colour 

    let Overtime = '';
    if ($("#checkboxOvertime").is(':checked'))
        Overtime = true;
    else
        Overtime = false;
    argument.push(Overtime); //overtime

    let MaxHours = jQuery('#inputMaxHours').val();
    argument.push(MaxHours); //MaxHours

    let MaxOvertime = jQuery('#inputMaxOvertime').val();
    argument.push(MaxOvertime); //MaxOvertime


    let Spatial = '';
    if ($("#checkboxSpatial").is(':checked'))
        Spatial = true;
    else
        Spatial = false;
    argument.push(Spatial); //Spatial 

    //let TypeQID = jQuery('#SelectType').val();
    //if (TypeQID === "Load")
    //    TypeQID = '';
    //argument.push(TypeQID);//TypeQID     
    argument.push('');//TypeQID     


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Shifts.asmx/HR_Att_Shift_Ins";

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
                    ShowNewShift(response.d);
                    cleardata();   
                    AlertDissmissalText('Shift Saved Successfully!', "Success", "#divShift", "before");
                },
                error: function (response, status, err) {
                    AlertDissmissalText(err, "Danger", "#divShift", "before");
                }
            }
        );
}
function ShowNewShift(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divShift", "before");
        return;
    }
    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        //let TypeQID_Name = row["TypeQID_Name"];


        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        //newrowdetails += '<td class="align-middle" id ="' + iQID + '-TypeQID_NameField">' + TypeQID_Name + '</td>';
        
        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="updateShift(this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="deleteShift(this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';

        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';
    }
    $('#tbodyShifts').prepend(newrowdetails);
}

//update
function updateData() {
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

    let iQID = jQuery('#inputhiddenShift').val();

    argument.push(iQID); //iQID
    argument.push(iQID); //iQIDold

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name

    let Description = jQuery('#textareaDescription').val();
    argument.push(Description); //Description

    let Start = jQuery('#inputStart').val();
    argument.push(Start); //Start

    let Hours = jQuery('#inputHours').val();
    argument.push(Hours); //Hours

    let Flexible = '';
    if ($("#checkboxFlexible").is(':checked'))
        Flexible = true;
    else
        Flexible = false;
    argument.push(Flexible); //Flexible

    let Late = jQuery('#inputLate').val();
    argument.push(Late); //Late

    let Early = jQuery('#inputEarly').val();
    argument.push(Early); //Early

    let inStart = jQuery('#inputInStart').val();
    argument.push(inStart); //InStart

    let InEnd = jQuery('#inputInEnd').val();
    argument.push(InEnd); //InEnd

    let OutStart = jQuery('#inputOutStart').val();
    argument.push(OutStart); //OutStart

    let OutEnd = jQuery('#inputOutEnd').val();
    argument.push(OutEnd); //OutEnd

    let Colour = jQuery('#inputColour').val();
    argument.push(Colour); //Colour 

    let Overtime = '';
    if ($("#checkboxOvertime").is(':checked'))
        Overtime = true;
    else
        Overtime = false;
    argument.push(Overtime); //Overtime


    let MaxHours = jQuery('#inputMaxHours').val();
    argument.push(MaxHours); //MaxHours

    let MaxOvertime = jQuery('#inputMaxOvertime').val();
    argument.push(MaxOvertime); //MaxOvertime

    let Spatial = '';
    if ($("#checkboxSpatial").is(':checked'))
        Spatial = true;
    else
        Spatial = false;
    argument.push(Spatial); //Spatial

    //let TypeQID = jQuery('#inputType').val();
    //argument.push(""); //TypeQID 
    argument.push(''); //TypeQID 

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Shifts.asmx/HR_Att_shift_upd";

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
                UpdateShiftRow(argument);
                cleardata();
                AlertDissmissalText('Shift Updated Successfully!', "Success", "#divShift", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divShift", "before");
            }
        }
    );
}
function UpdateShiftRow(data) {
    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];
    $('#inputhiddenShift').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

        var iUID = row[2];
        var Name = row[3];
        //var TypeQID_Name = $('#inputhiddenTypeName').val();

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(Name);
}
function updateShift(iQID) {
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
    var argument = [];
    argument.push(iQID);//iQID   
    argument.push('');//TypeQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Shifts.asmx/HR_Att_Shift_Qry";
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
                getData(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divShift", "before");
            }
        });


}
function getData(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divShift", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let Description = row["Description"];
    let Start = row["Start"];
    let Hours = row["Hours"];
    let Flexible = row["Flexible"];
    let Late = row["Late"];
    let Early = row["Early"];
    let InStart = row["InStart"];
    let InEnd = row["InEnd"];
    let OutStart = row["OutStart"];
    let OutEnd = row["OutEnd"];
    let Colour = row["Colour"];
    let Overtime = row["Overtime"];
    let MaxHours = row["MaxHours"];
    let MaxOvertime = row["MaxOvertime"];
    let Spatial = row["Spatial"];
    let TypeQID = row["TypeQID"];
    let TypeQID_Name = row["TypeQID_Name"];

    jQuery('#inputhiddenShift').val(iQID);
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputName').val(Name);
    jQuery('#textareaDescription').val(Description);
    jQuery('#inputStart').val(Start);
    jQuery('#inputHours').val(Hours);
   // jQuery('#inputhiddenTypeName').val(TypeQID_Name);
    

    if (Flexible === true || Flexible === 'True')
        $("#checkboxFlexible").prop("checked", true);
    else
        $("#checkboxFlexible").prop("checked", false);

    jQuery('#inputLate').val(Late);
    jQuery('#inputEarly').val(Early);
    jQuery('#inputInStart').val(InStart);
    jQuery('#inputInEnd').val(InEnd);
    jQuery('#inputOutStart').val(OutStart);
    jQuery('#inputOutEnd').val(OutEnd);
    jQuery('#inputColour').val(Colour);

    if (Overtime === true || Overtime === 'True')
        $("#checkboxOvertime").prop("checked", true);
    else
        $("#checkboxOvertime").prop("checked", false);

    jQuery('#inputMaxHours').val(MaxHours);
    jQuery('#inputMaxOvertime').val(MaxOvertime);

    if (Spatial === true || Spatial === 'True')
        $("#checkboxSpatial").prop("checked", true);
    else
        $("#checkboxSpatial").prop("checked", false);

    //jQuery('#labelTypeQID').text(TypeQID);
}


//delete
function deleteShift(iQID) {
    jQuery('#inputhiddenShift').val(iQID);
}
function shift_delete() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let iQID = $('#inputhiddenShift').val();
    var argument = [];

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HrE/HR/Att/Shifts.asmx/HR_Att_shift_del";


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
                Shift_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divShift", "before");
            }
        });
}

/*
function selectTypeQID() {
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
    argument.push('');//TypeQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Shift_Types.asmx/HR_Att_Shift_Types_Qry";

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
                initTypeQID(response.d);
                jQuery("#LoadType").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectType", "before");
            }
        });


}
function initTypeQID(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectType", "before");
        return;
    }

    jQuery('#optgroupTypeoptions').remove();
    let typeoption = '<optgroup id="optgroupTypeoptions" label="Type List">\n';

    if (rows.iData.length === 0) {
        typeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let TypeName = row["Name"];
        typeoption += '<option value="' + iQID + '">' + TypeName + '</option>\n';

    }
    typeoption += '</optgroup>';
    jQuery('#SelectType').append(typeoption);

}
function ViewSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divShift", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let TypeQID = row["TypeQID"];
    let TypeQID_Name = row["TypeQID_Name"];

    if (TypeQID !== "") {
        let typeoption = '<option id="selectedTypeOption" value=">' + TypeQID + '>' + TypeQID_Name + '</option>\n';
        jQuery('#SelectType').append(typeoption);
        jQuery('#SelectType').val(TypeQID);
        $("#SelectType").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
}
*/

//clear
function cleardata() {
   
    jQuery('#inputiUID').val('');
    jQuery('#inputName').val('');
    jQuery('#textareaDescription').val('');
    jQuery('#inputStart').val('');
    jQuery('#inputHours').val('');
    $("#checkboxFlexible").prop("checked", false);
    
    jQuery('#inputLate').val('');
    jQuery('#inputEarly').val('');
    jQuery('#inputInStart').val('');
    jQuery('#inputInEnd').val('');
    jQuery('#inputOutStart').val('');
    jQuery('#inputOutEnd').val('');
    jQuery('#inputColour').val('');
    jQuery('#checkboxOvertime').prop("checked", false);
    jQuery('#inputMaxHours').val('');
    jQuery('#inputMaxOvertime').val('');
    jQuery('#checkboxSpatial').prop("checked", false);

    //$("#SelectType").val($("#SelectType option:first").val());
    //$("#SelectType").trigger('change');
    //jQuery('#selectedTypeOption').remove();
    //jQuery('#optgroupTypeoptions').remove();

    jQuery('#inputhiddenShift').val('');
}

function InitShift() {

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
                Shift_Qry();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}