//Save
function Contact_Courses_Save() {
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

    let ContactQID = jQuery('#SelectContact').val();
    let CourseQID = jQuery('#SelectCourse').val();
    let event = '';

    if ($('#inputhiddenContact_Course').val() === '') {
        argument.push(ContactQID);//ContactQID   0
        argument.push(CourseQID);//CourseQID   1
        event = 'Insert';
    }
    else {
        argument.push(ContactQID);//ContactQID  0
        argument.push(ContactQID);//ContactQIDOld 1
        argument.push(CourseQID);//CourseQID  2
        argument.push(CourseQID);//CourseQIDOld 3
        event = 'Update';
    }

    var standardDiv = jQuery('#CourseDataTabStandard');
    
    let Date = jQuery('#inputCourseDate').val();
    argument.push(Date);//Date     4

    let Expiration = jQuery('#inputCourseExpiration').val();
    argument.push(Expiration);//Expiration     5

    let Degree = jQuery('#inputCourseDegree').val();
    argument.push(Degree);//Degree    6

    var Notes = standardDiv.find('#textareaCourseNotes').val();
    argument.push(Notes);//Notes     7
          
    argument.push('');//iModify     8

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if ($('#inputhiddenContact_Course').val() === '') {
        srv = "/iServices/Core/Cnt/Contact_Courses.asmx/iCnt_Contact_Courses_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Cnt/Contact_Courses.asmx/iCnt_Contact_Courses_Sp_Upd";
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
                saveTableLocalizations(response.d);
                if ($('#inputhiddenContact_Course').val() === '') ShowNewContact_Course(response.d);
                else UpdateContact_CourseRow(response.d);
                clearCoursesForm();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

function ShowNewContact_Course(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let ContactQID = row["ContactQID"];
        let CourseQID = row["CourseQID"];
        let Date = row["Date"];
        let CourseQID_Name = row["CourseQID_Name"];
        let Degree = row["Degree"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ContactQID + '-' + CourseQID + '-Coursetr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + CourseQID + '-CourseDateField">' + Date + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + CourseQID + '-CourseQID_NameField">' + CourseQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + CourseQID + '-CourseDegreeField">' + Degree + '</td>';
                       
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + CourseQID + '" onclick="Contact_Courses_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addCourses-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + CourseQID + '" onclick="Contact_Courses_View(' + "'DeleteCick'" + ', this.name);" data-target="#delCoursesFormModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }
    $('#tbodyContact_Course').prepend(newrowdetails);
}

function UpdateContact_CourseRow(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var row = rows.iData[0];
    let ContactQID = row["ContactQID"];
    let CourseQID = row["CourseQID"];
    let Date = row["Date"];
    let CourseQID_Name = row["CourseQID_Name"];
    let Degree = row["Degree"];

    var UpdRow = jQuery('#' + ContactQID + '-' + CourseQID + '-Coursetr');
    
    UpdRow.find('#' + ContactQID + '-' + CourseQID + '-CourseDateField').text(Date);
    UpdRow.find('#' + ContactQID + '-' + CourseQID + '-CourseQID_NameField').text(CourseQID_Name);
    UpdRow.find('#' + ContactQID + '-' + CourseQID + '-CourseDegreeField').text(Degree);
}

function saveTableLocalizations(result) {
    var rows = JSON.parse(result);


    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let ContactQID = jQuery('#SelectContact').val();
    let CourseQID = jQuery('#SelectCourse').val();

    var keysArgu = [ContactQID, CourseQID];

    let Key1St = keysArgu[0];
    let Key2Nd= keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iCnt].[Contact_Courses]';
    langArgu.push(ObjectName);//CourseQID

    let Keys = '';
    Keys = 'ContactQID=' + Key1St + '|' + Key2Nd;
    langArgu.push(Keys);//

   
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangNotes = langDiv.find('#textareaCourseNotes').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//

        if (LangNotes !== '') {
            Field = 'Notes|' + LangNotes;
            langArgu.push(Field);
        }

    }

    var data = { Credential: arr, Data: langArgu };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Lang/TableLocalizations.asmx/Save";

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
                if (SaveResponse.includes('0')) AlertDissmissalText('Contact Course Localizations Was Not Saved!', "Danger", "#divContact_Details", "before");
                else AlertDissmissalText('Contact Course Localizations Saved Successfully!', "Success", "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

//Delete
function Contact_Courses_Delete() { 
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

    let ContactQID = jQuery('#SelectContact').val();
    let CourseQID = jQuery('#SelectCourse').val();

    argument.push(ContactQID);//ContactQID 
    argument.push(CourseQID);//CourseQID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Cnt/Contact_Courses.asmx/iCnt_Contact_Courses_Sp_Del";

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
                jQuery('#' + ContactQID + '-' + CourseQID + '-Coursetr').remove();
                $('#inputhiddenContact_Course').val('');
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });

}

function DeleteContact_Course(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let ContactQID = row["ContactQID"];
    let CourseQID = row["CourseQID"]; 
    $('#inputhiddenContact_Course').val(CourseQID);

}

//Qry
function Contact_Courses_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Contact_CoursesLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    let ContactQID = jQuery('#SelectContact').val();
    argument.push(ContactQID);//ContactQID 
    argument.push('');//CourseQID 
    let Top = 'Top ' + jQuery('#inputTopCourses').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearchCourses').val();
    argument.push("%" + Keyword + "%");//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Courses.asmx/iCnt_Contact_Courses_Sp_Qry";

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
                ShowContact_CourseResults(response.d);
                ShowContact_Course(response.d);
                $("#Contact_CoursesLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });


}

function ShowContact_CourseResults(result) {

    var rows = JSON.parse(result);
    var Records = jQuery('#btnRecordsNoCourses').html();
    jQuery('#btnRecordsNoCourses').html('');
    var Result = jQuery('#btnResultOfRecordsCourses').html();
    jQuery('#btnResultOfRecordsCourses').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    $('#btnRecordsNoCourses').append(tRecords);
    $('#btnResultOfRecordsCourses').append(tResult);

}

function ShowContact_Course(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyContact_Course').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let ContactQID = row["ContactQID"];
        let CourseQID = row["CourseQID"];
        let Date = row["Date"];
        let CourseQID_Name = row["CourseQID_Name"];
        let Degree = row["Degree"];

        rowdetails += '<tr class="align-content-center" id="' + ContactQID + '-' + CourseQID + '-Coursetr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + CourseQID + '-CourseDateField">' + Date + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + CourseQID + '-CourseQID_NameField">' + CourseQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + CourseQID + '-CourseDegreeField">' + Degree + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + CourseQID + '" onclick="Contact_Courses_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addCourses-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + CourseQID + '" onclick="Contact_Courses_View(' + "'DeleteCick'" + ', this.name);" data-target="#delCoursesFormModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyContact_Course').append(rowdetails);
}

//View
function Contact_Courses_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let ContactQID = Argus[0];
    let CourseQID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(ContactQID);//ContactQID
    argument.push(CourseQID);//CourseQID  
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Courses.asmx/iCnt_Contact_Courses_Sp_Qry";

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
                if (event === 'ViewCick') {
                    ViewContact_Course(response.d);
                    ViewCourseSelectCommands(response.d);
                    viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteContact_Course(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

function ViewContact_Course(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    let ContactQID = row["ContactQID"];
    let CourseQID = row["CourseQID"];
    let Date = row["Date"];
    let Expiration = row["Expiration"];
    let Degree = row["Degree"];
    let Notes = row["Notes"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenContact_Course').val(CourseQID);
    //basictab  
    jQuery('#inputCourseDegree').val(Degree); 
    
    $("#inputCourseDate").val(Date);
    $("#inputCourseDate").on('dp.change', function (e) {
        $(this).val(Date);
    });

    $("#inputCourseExpiration").val(Expiration);
    $("#inputCourseExpiration").change(function () {
        $(this).val(Expiration);
    });

    var standardDiv = jQuery('#CourseDataTabStandard');
    standardDiv.find('#textareaCourseNotes').val(Notes);
   
    //systemtab
    jQuery('#labelCourseQID').text(CourseQID);    
    //trackingtab
    jQuery('#labelCourseiAccountQID').text(iAccountQID);
    jQuery('#labelCourseiEntry').text(iEntry);
    jQuery('#labelCourseiEntryTime').text(iEntryTime);
    jQuery('#labelCourseiEntrySystem').text(iEntrySystem);
    jQuery('#labelCourseiEntryDevice').text(iEntryDevice);
    jQuery('#labelCourseiModify').text(iModify);
    jQuery('#labelCourseiModifyTime').text(iModifyTime);
    jQuery('#labelCourseiModifySystem').text(iModifySystem);
    jQuery('#labelCourseiModifyDevice').text(iModifyDevice);
}

function ViewCourseSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let CourseQID = row["CourseQID"];
    let CourseQID_Name = row["CourseQID_Name"];

    let coursesoption = '<optgroup id="optgroupSelectedcoursesoptions" label="Selected Course">\n';
    coursesoption += '<option value="' + CourseQID + '">' + CourseQID_Name + '</option>\n';
    coursesoption += '</optgroup>';
    jQuery('#SelectCourse').prepend(coursesoption);
    jQuery('#SelectCourse').val(CourseQID);
    $("#SelectCourse").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let ContactQID = $('#inputhiddenContact').val();
    let CourseQID = $('#inputhiddenContact_Course').val();
    let ObjectName = '[iCnt].[Contact_Courses]';



    for (ll = 0; ll < rows.iDataLocalize.length; ++ll) {

        var row = rows.iDataLocalize[ll];
        //var iQID = row["iQID"];
        //var ObjectName = row["ObjectName"];
        //var Key1St = row["Key1St"];
        //var Key2Nd = row["Key2Nd"];
        //var Key3Rd = row["Key3Rd"];
        //var Key4Th = row["Key4Th"];
        //var KeyOther = row["KeyOther"];
        var ColumnName = row["ColumnName"];
        var DataText = row["DataText"];
        var LanguageCultureQID_iUID = row["LanguageCultureQID_iUID"];

        var langDiv = jQuery('#' + LanguageCultureQID_iUID.toLowerCase() + 'DataTab');

        if (ColumnName === 'Notes')
            langDiv.find('#textareaCourseNotes').val(DataText);
    }


}

//Clear
function clearCoursesForm() {
    jQuery('#inputCourseDegree').val('');
    jQuery('#inputCourseDate').val('');
    jQuery('#inputCourseExpiration').val('');

    jQuery('#SelectCourse').val('');
    $("#SelectCourse").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedcoursesoption").remove();
    $("#optgroupcoursesoption").remove();
    
    var standardDiv = jQuery('#CourseDataTabStandard');
    standardDiv.find('#textareaCourseNotes').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#textareaCourseNotes').val('');
    }
    $('#inputhiddenContact_Course').val('');
}

