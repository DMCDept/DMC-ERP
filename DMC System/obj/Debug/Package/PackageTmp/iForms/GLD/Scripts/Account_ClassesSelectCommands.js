function selectClassCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadCategoryQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadClassQID").addClass(["d-none"]);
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
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Classes.asmx/iHrE_Classes_Sp_Qry";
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
                initClassCommands(response.d);
                $("#loadClassQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectClassQID", "after");
            }
        });


}

function initClassCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupClassQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectClassQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupClassQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupClassQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let ClassQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        ClassQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupClassQIDoption').append(ClassQIDoption);
    $("#selectClassQID").val('');
}


        