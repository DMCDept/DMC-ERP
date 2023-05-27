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
    /// Summary description for Employee_Activity_Details
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Employee_Activity_Details : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Employee_Activity_Details()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }
        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "EmployeeQID": result = true; break;
                case "ActivityQID": result = true; break;
                case "SID": result = true; break;
                case "YearQID": result = true; break;
                case "PeriodQID": result = true; break;

                case "StartTime": result = true; break;
                case "Start": result = true; break;
                case "EndTime": result = true; break;
                case "End": result = true; break;
                case "ShiftQID_Name": result = true; break;
                case "Date": result = true; break;
                case "Type": result = true; break;
                case "FromDate": result = true; break;
                case "ToDate": result = true; break;
                case "Datepart": result = true; break;
                case "Opening": result = true; break;
                case "Balance": result = true; break;
                case "TotalBalance": result = true; break;
                case "Subtracted": result = true; break;
                case "Added": result = true; break;
                case "NetBalance": result = true; break;
                case "PostedBalance": result = true; break;
                case "IsActive": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangDatepart": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "EmployeeQID_iUID": result = true; break;
                case "iLangEmployeeQID_iUID": result = true; break;
                case "ActivityQID_Name": result = true; break;
                case "iLangActivityQID_Name": result = true; break;
                case "YearQID_Name": result = true; break;
                case "iLangYearQID_Name": result = true; break;
                case "PeriodQID_Name": result = true; break;
                case "iLangPeriodQID_Name": result = true; break;
                case "ContactQID_Name": result = true; break;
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.DateTime? Date = null;
            if (Data[1].Length != 0)
                Date = Convert.ToDateTime(Data[1]);

            System.Byte? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToByte(Data[2]);

            System.Guid? ShiftQID = null;
            if (Data[3].Length != 0)
                ShiftQID = new Guid(Data[3]);

            System.Guid? ActivityQID = null;
            if (Data[4].Length != 0)
                ActivityQID = new Guid(Data[4]);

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

            iCore.HR.Att.iHrT_Employee_Activity_Details Emp_Act_Det = new iCore.HR.Att.iHrT_Employee_Activity_Details(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Emp_Act_Det.GetOrigin(
                    EmployeeQID,
                    Date,
                    SID,
                    ShiftQID,
                    ActivityQID,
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.DateTime? Date = null;
            if (Data[1].Length != 0)
                Date = Convert.ToDateTime(Data[1]);

            System.Byte? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToByte(Data[2]);

            System.Guid? ShiftQID = null;
            if (Data[3].Length != 0)
                ShiftQID = new Guid(Data[3]);


            System.Guid? ActivityQID = null;
            if (Data[4].Length != 0)
                ActivityQID = new Guid(Data[4]);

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

            iCore.HR.Att.iHrT_Employee_Activity_Details Emp_Act_Det = new iCore.HR.Att.iHrT_Employee_Activity_Details(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Emp_Act_Det.GetView(
                    EmployeeQID,
                    Date,
                    SID,
                    ShiftQID,
                    ActivityQID,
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
        public string HR_Att_Emp_Act_Det_Qry(string[] Credential, string[] Data)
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.DateTime? Date = null;
            if (Data[1].Length != 0)
                Date = Convert.ToDateTime(Data[1]);

            System.Byte? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToByte(Data[2]);

            System.Guid? ShiftQID = null;
            if (Data[3].Length != 0)
                ShiftQID = new Guid(Data[3]);

            System.Guid? ActivityQID = null;
            if (Data[4].Length != 0)
                ActivityQID = new Guid(Data[4]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[5].Length != 0)
                Top = Data[5];

            System.String Where = null;
            if (Data[6].Length != 0)
                Where = Data[6];


            System.String Keyword = null;
            if (Data[7].Length != 0)
                Keyword = Data[7];


            System.String Order = null;
            if (Data[8].Length != 0)
                Order = Data[8];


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
            iCore.HR.Att.iHrT_Employee_Activity_Details Emp_Act_Det = new iCore.HR.Att.iHrT_Employee_Activity_Details(Hallmark);
            try
            {
                Emp_Act_Det.iHrT_Employee_Activity_Details_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    Date,
                    SID,
                    ShiftQID,
                    ActivityQID,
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


            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Emp_Act_Det.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Emp_Act_Det.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;


                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Total"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else if (dc.ColumnName == "Date")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else
                        datastring = data.ToString();

                    row.Add(dc.ColumnName, datastring);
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
        public string HR_Att_Emp_Act_Det_Ins(string[] Credential, string[] Data)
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


            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);


            System.DateTime? Date = null;
            if (Data[1].Length != 0)
                Date = Convert.ToDateTime(Data[1]);

            System.Byte? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToByte(Data[2]);


            System.Boolean? Off = null;
            if (Data[3].Length != 0)
                Off = Convert.ToBoolean(Data[3]);

            System.Boolean? Holiday = null;
            if (Data[4].Length != 0)
                Holiday = Convert.ToBoolean(Data[4]);

            System.String Type = null;
            if (Data[5] == null)
                Type = Data[5];

            System.Boolean? Flexible = null;
            if (Data[6].Length != 0)
                Flexible = Convert.ToBoolean(Data[6]);

            System.Boolean? HasActivites = null;
            if (Data[7].Length != 0)
                HasActivites = Convert.ToBoolean(Data[7]);

            System.Guid? ActivityQID = null;
            if (Data[8].Length != 0)
                ActivityQID = new Guid(Data[8]);

            System.DateTime? StartTime = null;
            if (Data[9].Length != 0)
                StartTime = Convert.ToDateTime(Data[9]);


            System.Boolean? In = null;
            if (Data[10].Length != 0)
                In = Convert.ToBoolean(Data[10]);

            System.DateTime? EndTime = null;
            if (Data[11].Length != 0)
                EndTime = Convert.ToDateTime(Data[11]);

            System.Boolean? Out = null;
            if (Data[12].Length != 0)
                Out = Convert.ToBoolean(Data[12]);

            System.DateTime? Start = null;
            if (Data[13].Length != 0)
                Start = Convert.ToDateTime(Data[13]);

            System.DateTime? End = null;
            if (Data[14].Length != 0)
                End = Convert.ToDateTime(Data[14]);

            System.Int16? Late = null;
            if (Data[15].Length != 0)
                Late = Convert.ToInt16(Data[15]);

            System.Int16? Early = null;
            if (Data[16].Length != 0)
                Early = Convert.ToInt16(Data[16]);

            System.Guid? ShiftQID = null;
            if (Data[21].Length != 0)
                ShiftQID = new Guid(Data[21]);


            System.Decimal? EndPost = null;
            if (Data[24].Length != 0)
                EndPost = Convert.ToDecimal(Data[24]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrE-Employee-Activity-Details";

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

            iCore.HR.Att.iHrT_Employee_Activity_Details Emp_Act_Det = new iCore.HR.Att.iHrT_Employee_Activity_Details(Hallmark);
            try
            {
                Emp_Act_Det.iHrT_Employee_Activity_Details_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    Date,
                    SID,
                    Off,
                    Holiday,
                    Type,
                    ShiftQID,
                    Flexible,
                    HasActivites,
                    ActivityQID,
                    StartTime,
                    In,
                    EndTime,
                    Out,
                    Start,
                    End,
                    Late,
                    Early,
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
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_HR_Att_Emp_Act_Det_Qry(EmployeeQID);
            result += "\n}";
            return result;
        }

        string Get_HR_Att_Emp_Act_Det_Qry(System.Guid? EmployeeQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.DateTime? Date = null;
            System.Byte? SID = null;
            System.Guid? ShiftQID = null;
            System.Guid? ActivityQID = null;

            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String iEntry = null;
            System.String iEntryTime = null;
            System.String iEntrySystem = null;
            System.String iEntryDevice = null;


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

            iCore.HR.Att.iHrT_Employee_Activity_Details Emp_Act_Det = new iCore.HR.Att.iHrT_Employee_Activity_Details(Hallmark);

            try
            {
                Emp_Act_Det.iHrT_Employee_Activity_Details_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    Date,
                    SID,
                    ShiftQID,
                    ActivityQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    iEntry,
                    iEntryTime,
                    iEntrySystem,
                    iEntryDevice);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Emp_Act_Det.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Emp_Act_Det.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string HR_Att_Emp_Act_Det_upd(string[] Credential, string[] Data)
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.Guid? EmployeeQIDOld = null;
            if (Data[1].Length != 0)
                EmployeeQIDOld = new Guid(Data[1]);

            System.DateTime? Date = null;
            if (Data[2].Length != 0)
                Date = Convert.ToDateTime(Data[2]);

            System.DateTime? DateOld = null;
            if (Data[3].Length != 0)
                DateOld = Convert.ToDateTime(Data[3]);


            System.Byte? SID = null;
            if (Data[4].Length != 0)
                SID = Convert.ToByte(Data[4]);

            System.Byte? SIDOld = null;
            if (Data[5].Length != 0)
                SIDOld = Convert.ToByte(Data[5]);

            System.Boolean? Off = null;
            if (Data[6] == null)
                Off = Convert.ToBoolean(Data[6]);

            System.Boolean? Holiday = null;
            if (Data[7].Length != 0)
                Holiday = Convert.ToBoolean(Data[7]);

            System.String Type = null;
            if (Data[8].Length != 0)
                Type = Data[8];


            System.Guid? ShiftQID = null;
            if (Data[9].Length != 0)
                ShiftQID = new Guid(Data[9]);


            System.Boolean? Flexible = null;
            if (Data[10].Length != 0)
                Flexible = Convert.ToBoolean(Data[10]);

            System.Boolean? HasActivites = null;
            if (Data[11].Length != 0)
                HasActivites = Convert.ToBoolean(Data[11]);


            System.Guid? ActivityQID = null;
            if (Data[12].Length != 0)
                ActivityQID = new Guid(Data[12]);

            System.DateTime? StartTime = null;
            if (Data[13].Length != 0)
                StartTime = Convert.ToDateTime(Data[13]);

            System.Boolean? In = null;
            if (Data[14].Length != 0)
                In = Convert.ToBoolean(Data[14]);

            System.DateTime? EndTime = null;
            if (Data[15].Length != 0)
                EndTime = Convert.ToDateTime(Data[15]);

            System.Boolean? Out = null;
            if (Data[16].Length != 0)
                Out = Convert.ToBoolean(Data[16]);

            System.DateTime? Start = null;
            if (Data[17].Length != 0)
                Start = Convert.ToDateTime(Data[17]);

            System.DateTime? End = null;
            if (Data[18].Length != 0)
                End = Convert.ToDateTime(Data[18]);

            System.Int16? Late = null;
            if (Data[19].Length != 0)
                Late = Convert.ToInt16(Data[19]);

            System.Int16? Early = null;
            if (Data[20].Length != 0)
                Early = Convert.ToInt16(Data[20]);

            System.Guid? ElementQID = null;
            if (Data[21].Length != 0)
                ElementQID = new Guid(Data[21]);



            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iHrE-Employee-Activity-Details";

            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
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

            iCore.HR.Att.iHrT_Employee_Activity_Details Emp_Act_Det = new iCore.HR.Att.iHrT_Employee_Activity_Details(Hallmark);

            try
            {
                Emp_Act_Det.iHrT_Employee_Activity_Details_Sp_Upd(
                    EmployeeQID,
                    EmployeeQIDOld,
                    Date,
                    DateOld,
                    SID,
                    SIDOld,
                    Off,
                    Holiday,
                    Type,
                    ShiftQID,
                    Flexible,
                    HasActivites,
                    ActivityQID,
                    StartTime,
                    In,
                    EndTime,
                    Out,
                    Start,
                    End,
                    Late,
                    Early,
                    iAccountQID,
                    iModify,
                    iModifyTime,
                    iModifySystem,
                    iModifyDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + Emp_Act_Det.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_HR_Att_Emp_Act_Det_Qry(EmployeeQID);
            result += "\n}";
            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string HR_Att_Emp_Act_Det_del(string[] Credential, string[] Data)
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.DateTime? Date = null;
            if (Data[1].Length != 0)
                Date = Convert.ToDateTime(Data[1]);

            System.Byte? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToByte(Data[2]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Boolean? iDeleteRelatedData = null;

            if (Data[1].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[1]);

            System.Int32? iReference = null;
            if (Data[2].Length != 0)
                iReference = Convert.ToInt32(Data[2]);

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
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.HR.Att.iHrT_Employee_Activity_Details Emp_Act_Det = new iCore.HR.Att.iHrT_Employee_Activity_Details(Hallmark);

            try
            {
                Emp_Act_Det.iHrT_Employee_Activity_Details_Sp_Del(
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    Date,
                    SID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    iDeleteRelatedData,
                    iReference);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Emp_Act_Det.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Emp_Act_Det.Columns)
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
        public string HR_Att_Emp_Act_Det_Qry_Count(string[] Credential, string[] Data)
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.DateTime? Date = null;
            if (Data[1].Length != 0)
                Date = Convert.ToDateTime(Data[1]);

            System.Byte? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToByte(Data[2]);

            System.Guid? ShiftQID = null;
            if (Data[3].Length != 0)
                ShiftQID = new Guid(Data[3]);

            System.Guid? ActivityQID = null;
            if (Data[3].Length != 0)
                ActivityQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[6].Length != 0)
                Where = Data[6];

            System.String Keyword = null;
            if (Data[7].Length != 0)
                Keyword = Data[7];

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
            iCore.HR.Att.iHrT_Employee_Activity_Details Emp_Act_Det = new iCore.HR.Att.iHrT_Employee_Activity_Details(Hallmark);
            try
            {
                Emp_Act_Det.iHrT_Employee_Activity_Details_Sp_Qry_Count(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    Date,
                    SID,
                    ShiftQID,
                    ActivityQID,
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

            foreach (System.Data.DataRow dr in Emp_Act_Det.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Emp_Act_Det.Columns)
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
        public string HR_Att_Emp_Act_Det_Request(string[] Credential, string[] Data)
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
            // if (Data[0].Length != 0)
            //   RequestQID = new Guid(Data[0]);

            System.Boolean? Admin = null;
            if (Data[0].Length != 0)
                Admin = Convert.ToBoolean(Data[0]);

            System.Guid? EmployeeQID = null;
            if (Data[1].Length != 0)
                EmployeeQID = new Guid(Data[1]);

            System.Guid? ActivityQID = null;
            if (Data[2].Length != 0)
                ActivityQID = new Guid(Data[2]);

            System.DateTime? StartTime = null;
            if (Data[3].Length != 0)
                StartTime = Convert.ToDateTime(Data[3]);

            System.Decimal? Value = null;
            if (Data[4].Length != 0)
                Value = Convert.ToDecimal(Data[4]);

            System.Guid? ShiftQID = null;
            if (Data[5].Length != 0)
                ShiftQID = new Guid(Data[5]);

            System.Guid? CauseQID = null;
            if (Data[6].Length != 0)
                CauseQID = new Guid(Data[6]);

            System.String CauseNotes = null;
            if (Data[7].Length != 0)
                CauseNotes = Data[7];

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-week-plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];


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

            iCore.HR.Att.iHrT_Employee_Activity_Details Emp_Act_Det = new iCore.HR.Att.iHrT_Employee_Activity_Details(Hallmark);
            try
            {
                Emp_Act_Det.iHrT_Employee_Activity_Details_Sp_Request(
                    iSession,
                    iLang,
                    ref iProcess,
                    ref RequestQID,
                    Admin,
                    EmployeeQID,
                    ActivityQID,
                    StartTime,
                    Value,
                    ShiftQID,
                    CauseQID,
                    CauseNotes,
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

            //JavaScriptSerializer Js = new JavaScriptSerializer();
            //Js.MaxJsonLength = Int32.MaxValue;
            //List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            //Dictionary<string, string> row;

            //foreach (System.Data.DataRow dr in Emp_Act_Det.Rows)
            //{
            //    row = new Dictionary<string, string>();

            //    foreach (System.Data.DataColumn dc in Emp_Act_Det.Columns)
            //    {
            //        if (!Accept(dc.ColumnName))
            //            continue;
            //        row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
            //    }

            //    rows.Add(row);
            //}

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessage.ToString() + "\",";
            result += "\"iMessageText\":\"" + iMessageText + "\",";
            result += "\"RequestQID\":\"" + RequestQID.ToString() + "\",";
            result += "\"EmployeeQID\":\"" + EmployeeQID.ToString() + "\",";
            result += "\"ActivityQID\":\"" + ActivityQID.ToString() + "\"";
            result += "\n}";
            return result;

        }

    }
}
