jQuery(window).ready(
    function () {
        InitCourses();
    }
);

//Save
function Courses_Save() {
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

    let iQID = $('#inputhiddenCourses').val();
    let event = '';

    if (iQID === '') {
        argument.push('');//iQID   0
    }
    else {
        argument.push(iQID);//iQID  0
        argument.push(iQID);//iQIDOld 1
    }

    var standardDiv = jQuery('#DataTabStandard');

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID);//iUID    2
    var Name = standardDiv.find('#inputName').val();
    argument.push(Name);//Name     3

    var Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description     4

    let MinimumValue = jQuery('#inputMinimumValue').val();
    argument.push(MinimumValue);//MinimumValue    5

    let CourseValue = jQuery('#inputCourseValue').val();
    argument.push(CourseValue);//CourseValue    6

    let CategoryQID = jQuery('#SelectCategory').val();
    if (CategoryQID === 'Load')
        CategoryQID = '';
    argument.push(CategoryQID);//CategoryQID    7


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/HrE/Courses.asmx/iHrE_Courses_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/HrE/Courses.asmx/iHrE_Courses_Sp_Upd";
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
                //saveTableLocalizations(response.d);
                if (iQID === '') ShowNewCourses(response.d);
                else UpdateCoursesRow(argument);
                clearForm();
                if (event === 'Insert')AlertDissmissalText('Course Saved Successfully!', "Success", "#divCourses", "before");
                else AlertDissmissalText('Course Updated Successfully!', "Success", "#divCourses", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCourses", "before");
            }
        });
}

function ShowNewCourses(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCourses", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var CategoryQID_Name = row["CategoryQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-CategoryQID_NameField">' + CategoryQID_Name + '</td>';

        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Courses_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Courses_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyCourses').prepend(newrowdetails);

}

function UpdateCoursesRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenCourses').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    let iUID = row[2];
    let Name = row[3];
    let CategoryQID = row[7];
    getCategoryName(CategoryQID);

    let CategoryQID_Name = $('#inputhiddenCategoryName').val();


    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(Name);
    UpdRow.find('#' + iQID + '-CategoryQID_NameField').text(CategoryQID_Name);

}

function getCategoryName(CategoryQID) {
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
    argument.push(CategoryQID);//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Course_Categories.asmx/iHrE_Course_Categories_Sp_Qry";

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
                initCategoryName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCourses", "after");
            }
        });


}

function initCategoryName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCourses", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var CategoryQID = row["CategoryQID"];
    var CategoryQID_Name = row["Name"];

    $('#inputhiddenCategoryName').val(CategoryQID_Name);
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


    var iQID = $('#inputhiddenCourses').val();


    var langArgu = [];

    let ObjectName = '[iHrE].[Courses]';
    langArgu.push(ObjectName);//iQID


    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangName = langDiv.find('#inputName').val();
        var LangDescription = langDiv.find('#textareaDescription').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//iQID

        if (LangName !== '') {
            Field = 'Name|' + LangName;
            langArgu.push(Field);
        }
        if (LangDescription !== '') {
            Field = 'Description|' + LangDescription;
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
                if (SaveResponse.includes('0')) AlertDissmissalText('Course Localizations Was Not Saved!', "Danger", "#divCourses", "before");
                else AlertDissmissalText('Course Localizations Saved Successfully!', "Success", "#divCourses", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCourses", "before");
            }
        });
}

//Delete
function Courses_Delete() {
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


    let iQID = $('#inputhiddenCourses').val();


    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HrE/Courses.asmx/iHrE_Courses_Sp_Del";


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
                $('#inputhiddenCourses').val('');
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Course, it is Already Used!', "Danger", "#divCourses", "before");
                else {
                    Courses_Qry('Search');
                    AlertDissmissalText('Course Deleted Successfully!', "Warning", "#divCourses", "before");
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCourses", "before");
            }
        });

}

function DeleteCourse(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCourses", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var iQID = row["iQID"];
    $('#inputhiddenCourses').val(iQID);

}

//Qry
function Courses_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#CoursesLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID   
    argument.push('');//CategoryQID
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Courses.asmx/iHrE_Courses_Sp_Qry";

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
                if (event === 'load') {
                    ShowLanguage(response.d);
                }
                ShowCoursesResults(response.d);
                ShowCourses(response.d);
                $("#CoursesLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCourses", "before");
            }
        });


}

function ShowCoursesResults(result) {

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
        AlertDissmissalText(msg, cls, "#divCourses", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowCourses(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyCourses').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCourses", "before");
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
        var CategoryQID_Name = row["CategoryQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-CategoryQID_NameField">' + CategoryQID_Name + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Courses_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Courses_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';        
    }
    $('#tbodyCourses').append(rowdetails);

}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divCourses", "before");
        return;
    }

    let inputlang = '';



    for (il = 0; il < rows.iDataLang.length; ++il) {
        let lang = '';
        let langContent = '';

        var langrow = rows.iDataLang[il];
        var NodeName = langrow["NodeName"];
        var Name = langrow["Name"];
        var NaturalName = langrow["NaturalName"];
        var Class = langrow["Class"];
        var Icon = langrow["Icon"];
        var NativeName = langrow["NativeName"];

        if (inputlang !== '')
            inputlang += ',';


        var langlink = '';
        langlink = LanguageList.replace('>Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"languageClass"', '"' + Class + '"');
        langlink = langlink.replace('#DataTabStandard', "#" + NodeName.toLowerCase() + 'DataTab');

        var langtab = '';
        langtab = LanguageContent.replace('id="DataTabStandard"', 'id="' + NodeName.toLowerCase() + 'DataTab"');

        lang = lang + langlink;
        jQuery('#ulLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langtabContent').append(langContent);
        inputlang += NodeName;
    }


    $('#inputhiddenLangs').val(inputlang);
    $("#langdefLbl").eq(0).addClass(["active"]);
    $("#DataTabStandard").addClass(["active"]);

}

//View
function Courses_View(event, iQID) {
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


    argument.push(iQID);//iQID
    argument.push('');//CategoryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Courses.asmx/iHrE_Courses_Sp_Qry";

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
                    ViewCourses(response.d);
                    ViewSelectCommands(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteCourse(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCourses", "before");
            }
        });


}

function ViewCourses(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCourses", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let Description = row["Description"];
    let MinimumValue = row["MinimumValue"];
    let CourseValue = row["Value"];
    let iAccountQID = row["iAccountQID"];
    let CategoryQID_Name = row["CategoryQID_Name"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];


    $('#inputhiddenCourses').val(iQID);

    var standardDiv = jQuery('#DataTabStandard');    

    $('#inputhiddenCategoryName').val(CategoryQID_Name);
    //basictab
    standardDiv.find('#textareaDescription').val(Description);
    standardDiv.find('#inputName').val(Name);
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputMinimumValue').val(MinimumValue);
    jQuery('#inputCourseValue').val(CourseValue);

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

function ViewSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCourses", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var CategoryQID = row["CategoryQID"];
    var CategoryQID_Name = row["CategoryQID_Name"];

    if (CategoryQID !== '') {
        let categoryoption = '<optgroup id="optgroupSelectedcategoryoption" label="Selected Category">\n';
        categoryoption += '<option value="' + CategoryQID + '">' + CategoryQID_Name + '</option>\n';
        categoryoption += '</optgroup>';
        jQuery('#SelectCategory').prepend(categoryoption);
        jQuery('#SelectCategory').val(CategoryQID);
        $("#SelectCategory").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCourses", "before");
        return;
    }

    let CourseiQID = $('#inputhiddenCourses').val();
    let ObjectName = '[iHrE].[Courses]';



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


        if (ColumnName === 'Name')
            langDiv.find('#inputName').val(DataText);
        if (ColumnName === 'Description')
            langDiv.find('#textareaDescription').val(DataText);

    }


}

//Clear
function clearForm() {
    jQuery('#inputiUID').val('');
    jQuery('#inputMinimumValue').val('');
    jQuery('#inputCourseValue').val('');

    jQuery('#SelectCategory').val('');
    $("#SelectCategory").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedcategoryoption").remove();

    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#inputName').val('');
    standardDiv.find('#textareaDescription').val('');

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');
        langDiv.find('#inputName').val('');
        langDiv.find('#textareaDescription').val('');
    }

    $('#inputhiddenCourses').val('');
}

//init
function InitCourses() {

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
                Courses_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

