using System;
using System.Collections.Generic;
using System.Linq;
using System.ServiceModel.Web;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Services;

namespace DMC_System.iServices.Core.HrE.HR.Att
{
    /// <summary>
    /// Summary description for Requests
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Requests : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Requests()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }
        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "Date": result = true; break;
                case "Admin": result = true; break;
                case "EmployeeQID": result = true; break;
                case "ManagerQID": result = true; break;
                case "CauseQID": result = true; break;
                case "CauseNotes": result = true; break;
                case "ActivityQID": result = true; break;
                case "Datepart": result = true; break;
                case "ShiftQID": result = true; break;
                case "Start": result = true; break;
                case "Value": result = true; break;
                case "End": result = true; break;
                case "Verified": result = true; break;
                case "VerifyNotes": result = true; break;
                case "Approved": result = true; break;
                case "ApproveReasonQID": result = true; break;
                case "ApproveNotes": result = true; break;
                case "Notes": result = true; break;
                case "FirstContactQID": result = true; break;
                case "FirstApproved": result = true; break;
                case "FirstApproveReasonQID": result = true; break;
                case "FirstApproveNotes": result = true; break;
                case "SecondContactQID": result = true; break;
                case "SecondApproved": result = true; break;
                case "SecondApproveReasonQID": result = true; break;
                case "SecondApproveNotes": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangiUID": result = true; break;
                case "iLangCauseNotes": result = true; break;
                case "iLangDatepart": result = true; break;
                case "iLangVerifyNotes": result = true; break;
                case "iLangApproveNotes": result = true; break;
                case "iLangNotes": result = true; break;
                case "iLangFirstApproveNotes": result = true; break;
                case "iLangSecondApproveNotes": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "ShiftQID_Name": result = true; break;
                case "iLangShiftQID_Name": result = true; break;
                case "EmployeeQID_iUID": result = true; break;
                case "iLangEmployeeQID_iUID": result = true; break;
                case "ManagerQID_iUID": result = true; break;
                case "iLangManagerQID_iUID": result = true; break;
                case "CauseQID_Name": result = true; break;
                case "iLangCauseQID_Name": result = true; break;
                case "ApproveReasonQID_Name": result = true; break;
                case "iLangApproveReasonQID_Name": result = true; break;
                case "FirstApproveReasonQID_Name": result = true; break;
                case "iLangFirstApproveReasonQID_Name": result = true; break;
                case "SecondApproveReasonQID_Name": result = true; break;
                case "iLangSecondApproveReasonQID_Name": result = true; break;
                case "FirstContactQID_Name": result = true; break;
                case "iLangFirstContactQID_Name": result = true; break;
                case "SecondContactQID_Name": result = true; break;
                case "iLangSecondContactQID_Name": result = true; break;
                case "ActivityQID_Name": result = true; break;
                case "iLangActivityQID_Name": result = true; break;
                case "EmployeeQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetOrigin(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? EmployeeQID = null;
            if (Data[1].Length != 0)
                EmployeeQID = new Guid(Data[1]);

            System.Guid? ManagerQID = null;
            if (Data[2].Length != 0)
                ManagerQID = new Guid(Data[2]);

            System.Guid? CauseQID = null;
            if (Data[3].Length != 0)
                CauseQID = new Guid(Data[3]);

            System.Guid? ActivityQID = null;
            if (Data[4].Length != 0)
                ActivityQID = new Guid(Data[4]);

            System.Guid? ShiftQID = null;
            if (Data[5].Length != 0)
                ShiftQID = new Guid(Data[5]);

            System.Guid? ApproveReasonQID = null;
            if (Data[6].Length != 0)
                ApproveReasonQID = new Guid(Data[6]);

            System.Guid? FirstContactQID = null;
            if (Data[7].Length != 0)
                FirstContactQID = new Guid(Data[7]);

            System.Guid? FirstApproveReasonQID = null;
            if (Data[8].Length != 0)
                FirstApproveReasonQID = new Guid(Data[8]);

            System.Guid? SecondContactQID = null;
            if (Data[9].Length != 0)
                SecondContactQID = new Guid(Data[9]);

            System.Guid? SecondApproveReasonQID = null;
            if (Data[10].Length != 0)
                SecondApproveReasonQID = new Guid(Data[10]);

            System.Guid? iAccountQID = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.Att.iHrT_Requests Req = new iCore.HR.Att.iHrT_Requests(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Req.GetOrigin(
                   iQID,
                   EmployeeQID,
                   ManagerQID,
                   CauseQID,
                   ActivityQID,
                   ShiftQID,
                   ApproveReasonQID,
                   FirstContactQID,
                   FirstApproveReasonQID,
                   SecondContactQID,
                   SecondApproveReasonQID,
                   iAccountQID);
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;

            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetView(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? EmployeeQID = null;
            if (Data[1].Length != 0)
                EmployeeQID = new Guid(Data[1]);

            System.Guid? ManagerQID = null;
            if (Data[2].Length != 0)
                ManagerQID = new Guid(Data[2]);

            System.Guid? CauseQID = null;
            if (Data[3].Length != 0)
                CauseQID = new Guid(Data[3]);

            System.Guid? ActivityQID = null;
            if (Data[4].Length != 0)
                ActivityQID = new Guid(Data[4]);

            System.Guid? ShiftQID = null;
            if (Data[5].Length != 0)
                ShiftQID = new Guid(Data[5]);

            System.Guid? ApproveReasonQID = null;
            if (Data[6].Length != 0)
                ApproveReasonQID = new Guid(Data[6]);

            System.Guid? FirstContactQID = null;
            if (Data[7].Length != 0)
                FirstContactQID = new Guid(Data[7]);

            System.Guid? FirstApproveReasonQID = null;
            if (Data[8].Length != 0)
                FirstApproveReasonQID = new Guid(Data[8]);

            System.Guid? SecondContactQID = null;
            if (Data[9].Length != 0)
                SecondContactQID = new Guid(Data[9]);

            System.Guid? SecondApproveReasonQID = null;
            if (Data[10].Length != 0)
                SecondApproveReasonQID = new Guid(Data[10]);

            System.Guid? iAccountQID = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.Att.iHrT_Requests Req = new iCore.HR.Att.iHrT_Requests(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Req.GetView(
                    iQID,
                   EmployeeQID,
                   ManagerQID,
                   CauseQID,
                   ActivityQID,
                   ShiftQID,
                   ApproveReasonQID,
                   FirstContactQID,
                   FirstApproveReasonQID,
                   SecondContactQID,
                   SecondApproveReasonQID,
                   iAccountQID);
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string HR_Att_Request_Qry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater

            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);


            System.Guid? EmployeeQID = null;
            if (Data[1].Length != 0)
                EmployeeQID = new Guid(Data[1]);

            System.Guid? ManagerQID = null;
            if (Data[2].Length != 0)
                ManagerQID = new Guid(Data[2]);

            System.Guid? CauseQID = null;
            if (Data[3].Length != 0)
                CauseQID = new Guid(Data[3]);

            System.Guid? ActivityQID = null;
            if (Data[4].Length != 0)
                ActivityQID = new Guid(Data[4]);

            System.Guid? ShiftQID = null;
            if (Data[5].Length != 0)
                ShiftQID = new Guid(Data[5]);

            System.Guid? ApproveReasonQID = null;
            if (Data[6].Length != 0)
                ApproveReasonQID = new Guid(Data[6]);

            System.Guid? FirstContactQID = null;
            if (Data[7].Length != 0)
                FirstContactQID = new Guid(Data[7]);

            System.Guid? FirstApproveReasonQID = null;
            if (Data[8].Length != 0)
                FirstApproveReasonQID = new Guid(Data[8]);

            System.Guid? SecondContactQID = null;
            if (Data[9].Length != 0)
                SecondContactQID = new Guid(Data[9]);

            System.Guid? SecondApproveReasonQID = null;
            if (Data[10].Length != 0)
                SecondApproveReasonQID = new Guid(Data[10]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[11].Length != 0)
                Top = Data[11];

            System.String Where = null;
            if (Data[12].Length != 0)
                Where = Data[12];


            System.String Keyword = null;
            if (Data[13].Length != 0)
                Keyword = Data[13];


            System.String Order = null;
            if (Data[14].Length != 0)
                Order = Data[14];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.Att.iHrT_Requests Req = new iCore.HR.Att.iHrT_Requests(Hallmark);

            try
            {
                Req.iHrT_Requests_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                     EmployeeQID,
                   ManagerQID,
                   CauseQID,
                   ActivityQID,
                   ShiftQID,
                   ApproveReasonQID,
                   FirstContactQID,
                   FirstApproveReasonQID,
                   SecondContactQID,
                   SecondApproveReasonQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top,
                    Where,
                    Keyword,
                    Order);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iHrT_Requests_Fn_Count  
                TotalRecordsNo = Req.iHrT_Requests_Fn_Count(iQID);

                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? NoOfRecords = 0;
            try
            {
                #region iHrT_Activities_Sp_Qry_Count  
                Req.iHrT_Requests_Sp_Qry_Count(
                       ref iAffectedRowsNo,
                     iSession,
                     iLang,
                     ref iProcess,
                     iQID,
                      EmployeeQID,
                    ManagerQID,
                    CauseQID,
                    ActivityQID,
                    ShiftQID,
                    ApproveReasonQID,
                    FirstContactQID,
                    FirstApproveReasonQID,
                    SecondContactQID,
                    SecondApproveReasonQID,
                     iAccountQID,
                     iUser,
                     ref iMessage,
                     ref iMessageText,
                     Where,
                     Keyword,
                     ref NoOfRecords
                     );
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Req.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Req.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    string fielddata = formatDataType.GetValue(dr[dc.ColumnName]);
                    row.Add(dc.ColumnName, fielddata);
                }

                rows.Add(row);
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += NoOfRecords.ToString();
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]

        public string HR_Att_Request_Qry_Count(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);


            System.Guid? EmployeeQID = null;
            if (Data[1].Length != 0)
                EmployeeQID = new Guid(Data[1]);

            System.Guid? ManagerQID = null;
            if (Data[2].Length != 0)
                ManagerQID = new Guid(Data[2]);

            System.Guid? CauseQID = null;
            if (Data[3].Length != 0)
                CauseQID = new Guid(Data[3]);

            System.Guid? ActivityQID = null;
            if (Data[4].Length != 0)
                ActivityQID = new Guid(Data[4]);

            System.Guid? ShiftQID = null;
            if (Data[5].Length != 0)
                ShiftQID = new Guid(Data[5]);

            System.Guid? ApproveReasonQID = null;
            if (Data[6].Length != 0)
                ApproveReasonQID = new Guid(Data[6]);

            System.Guid? FirstContactQID = null;
            if (Data[7].Length != 0)
                FirstContactQID = new Guid(Data[7]);

            System.Guid? FirstApproveReasonQID = null;
            if (Data[8].Length != 0)
                FirstApproveReasonQID = new Guid(Data[8]);

            System.Guid? SecondContactQID = null;
            if (Data[9].Length != 0)
                SecondContactQID = new Guid(Data[9]);

            System.Guid? SecondApproveReasonQID = null;
            if (Data[10].Length != 0)
                SecondApproveReasonQID = new Guid(Data[10]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[4].Length != 0)
                Where = Data[4];

            System.String Keyword = null;
            if (Data[5].Length != 0)
                Keyword = Data[5];

            System.Int32? NoOfRecords = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.HR.Att.iHrT_Requests Req = new iCore.HR.Att.iHrT_Requests(Hallmark);
            try
            {
                Req.iHrT_Requests_Sp_Qry_Count(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                   EmployeeQID,
                    ManagerQID,
                    CauseQID,
                    ActivityQID,
                    ShiftQID,
                    ApproveReasonQID,
                    FirstContactQID,
                    FirstApproveReasonQID,
                    SecondContactQID,
                    SecondApproveReasonQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Where,
                    Keyword,
                    ref NoOfRecords);

            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;

            foreach (System.Data.DataRow dr in Req.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Req.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";

            result += Js.Serialize(rows);
            result += "\n}";

            return result;

        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iHrT_Requests_Sp_Cancel(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? RequestQID = null;
            if (Data[0].Length != 0)
                RequestQID = new Guid(Data[0]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-Activities";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.Att.iHrT_Requests Req = new iCore.HR.Att.iHrT_Requests(Hallmark);

            try
            {
                Req.iHrT_Requests_Sp_Cancel(
                    iSession,
                    iLang,
                    ref iProcess,
                    ref RequestQID,
                    iAccountQID,
                    iEntry,
                    iEntryTime,
                    iEntrySystem,
                    iEntryDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);
            }

            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Req.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Req.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";
            return result;

        }
    }
}
