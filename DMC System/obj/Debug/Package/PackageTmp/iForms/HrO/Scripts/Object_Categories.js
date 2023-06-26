jQuery(window).ready(
    function () {
        InitObjectCategories();
    }
);
 //save
function save() {
    let inputhiddeniQID =  $('#inputhiddeniQID').val();
    if (inputhiddeniQID == null || inputhiddeniQID == '') {
        Object_Categories_Save();
    }
    else {
        update_data();
    }
}
//Qry
function ObjectCategories_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#ObjectCategoriesLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID   
    let Top = jQuery('#inputTop').val();
    argument.push('Top ' + Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Object_Categories.asmx/iHrO_Object_Categories_Qry";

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
                ShowObjectCategoriesResults(response.d);
                ShowObjectCategories(response.d);
                $("#ObjectCategoriesLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divClasses", "before");
            }
        });


}
function ShowObjectCategoriesResults(result) {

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
        AlertDissmissalText(msg, cls, "#divClasses", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}
function ShowObjectCategories(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyObjectCategories').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divClasses", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        let Description = row["Description"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="get_data(this.name)" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Object_Categories_Delete(this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyObjectCategories').append(rowdetails);

}

 //insert
function Object_Categories_Save() {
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
    let iUID = $('#inputiUID').val();
    argument.push(iUID);//iUID 
    let Name = $('#inputName').val();
    argument.push(Name);//Name
    let Description = $('#inputDescription').val();
    argument.push(Description);//Description
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HrO/Object_Categories.asmx/iHrO_Object_Categories_Ins";
   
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
                ShowNewObject_Categories(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divBatches", "before");
            }
        });
}
function ShowNewObject_Categories(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divBatches", "before");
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

        newrowdetailDetails += '<tr class="align-content-center bg-success text-white"  id="' + iQID + '-tr">';
        newrowdetailDetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetailDetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetailDetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetailDetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        newrowdetailDetails += '<td class="text-center">';
        //table row Controls
        newrowdetailDetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="get_data(this.name)" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetailDetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Object_Categories_Delete(this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetailDetails += '</td>';

        newrowdetailDetails += '</tr>';
    }

    $('#tbodyObjectCategories').prepend(newrowdetailDetails);

}

//update
function get_data(iQID) {
    let inputhiddeniQID = iQID;
    $('#inputhiddeniQID').val(inputhiddeniQID);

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
    argument.push(inputhiddeniQID);//iQID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrO/Object_Categories.asmx/iHrO_Object_Categories_Qry";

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
                view_data(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divClasses", "before");
            }
        });

}
function view_data(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divClasses", "before");
        return;
    }

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        let Description = row["Description"];
        let iAccountQID = row["iAccountQID"]
        let iEntry = row["iEntry"];
        let iEntryTime = row["iEntryTime"];
        let iEntrySystem = row["iEntrySystem"];
        let iEntryDevice = row["iEntryDevice"];
        let iModify = row["iModify"];
        let iModifyTime = row["iModifyTime"];
        let iModifySystem = row["iModifySystem"];
        let iModifyDevice = row["iModifyDevice"];


        $('#labeliQID').text(iQID);
        $('#inputiUID').val(iUID);
        $('#inputName').val(Name);
        $('#inputDescription').val(Description);
        $('#labeliAccountQID').text(iAccountQID);
        $('#labeliEntry').text(iEntry);
        $('#labeliEntryTime').text(iEntryTime);
        $('#labeliEntrySystem').text(iEntrySystem);
        $('#labeliEntryDevice').text(iEntryDevice);
        $('#labeliModify').text(iModify);
        $('#iModifyTime').text(iModifyTime);
        $('#labeliModifySystem').text(iModifySystem);
        $('#labeliModifyDevice').text(iModifyDevice);


    }


}

function update_data() {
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
    argument.push(iQID);//iQIDOld
    let iUID = $('#inputiUID').val();
    argument.push(iUID);//iUID 
    let Name = $('#inputName').val();
    argument.push(Name);//Name
    let Description = $('#inputDescription').val();
    argument.push(Description);//Description
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HrO/Object_Categories.asmx/iHrO_Object_Categories_upd";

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
                ObjectCategories_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divBatches", "before");
            }
        });
}
//Delete 
function Object_Categories_Delete(iQID) {
    let inputhiddeniQID = iQID;
    $('#inputhiddeniQID').val(inputhiddeniQID);
}
function Object_Categories_Delete_confirm() {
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

    var srv = "/iServices/Core/HrO/Object_Categories.asmx/iHrO_Object_Categories_del";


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
                $('#inputhiddeniQID').val('');
                ObjectCategories_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCategories", "before");
            }
        });

}

//clear
function clearObjCat() {
    $('#inputhiddeniQID').val('');
    $('#labeliQID').text('-----');
    $('#inputiUID').val('')
    $('#inputName').val('');
    $('#inputDescription').val('');
    $('#labeliAccountQID').text('-----');
    $('#labeliEntry').text('-----');
    $('#labeliEntryTime').text('-----');
    $('#labeliEntrySystem').text('-----');
    $('#labeliEntryDevice').text('-----');
    $('#labeliModify').text('-----');
    $('#iModifyTime').text('-----');
    $('#labeliModifySystem').text('-----');
    $('#labeliModifyDevice').text('-----');
}
//init
function InitObjectCategories() {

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
                ObjectCategories_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

