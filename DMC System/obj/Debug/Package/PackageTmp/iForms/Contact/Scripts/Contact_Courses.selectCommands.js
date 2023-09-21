//CourseQID 
function selectCourseCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (argu !== 'Load') {return;}
    jQuery('#loadCourse').removeClass('d-none');
    jQuery('#LoadSelectCourse').remove();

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
    argument.push('');//Keyword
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
                initCourseCommands(response.d);
                jQuery('#loadCourse').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCourse", "after");
            }
        });


}

function initCourseCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCourse", "after");
        return;
    }
    
    let coursesoption = '<optgroup id="optgroupcoursesoptions" label="Course List">\n';

    if (rows.iData.length === 0) {
        coursesoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let CourseName = row["Name"];
        coursesoption += '<option value="' + iQID + '">' + CourseName + '</option>\n';
    }
    coursesoption += '</optgroup>';
    jQuery('#SelectCourse').append(coursesoption);
}

