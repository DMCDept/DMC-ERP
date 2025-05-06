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
    /// Summary description for Employee_Activities
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Employee_Activities : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Employee_Activities()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }
        
        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "EmployeeQID": result = true; break;
                case "Date": result = true; break;
                case "Off": result = true; break;
                case "HolidayQID": result = true; break;
                case "BeforeOvertime": result = true; break;
                case "AfterOvertime": result = true; break;
                case "ActivityBeforeOvertime": result = true; break;
                case "ActivityAfterOvertime": result = true; break;
                case "RealWorkTime": result = true; break;
                case "ActivityTime": result = true; break;
                case "ActivityCount": result = true; break;
                case "Late": result = true; break;
                case "LateTime": result = true; break;
                case "EarlyTime": result = true; break;
                case "ActivityLateTime": result = true; break;
                case "ActivityEarlyTime": result = true; break;
                case "Absent": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "HolidayQID_Name": result = true; break;

                case "Shifts": result = true; break;
                case "Activities": result = true; break;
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


            System.DateTime? EmployeeDate = null;
            if (Data[1].Length != 0)
                EmployeeDate = Convert.ToDateTime(Data[1]);

            System.Guid? HolidayQID = null;
            if (Data[2].Length != 0)
                HolidayQID = new Guid(Data[2]);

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

            iCore.HR.Att.iHrT_Employee_Activities emp_Act = new iCore.HR.Att.iHrT_Employee_Activities(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = emp_Act.GetOrigin(
                    EmployeeQID,
                    EmployeeDate,
                    HolidayQID,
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

            System.DateTime? EmployeeDate = null;
            if (Data[1].Length != 0)
                EmployeeDate = Convert.ToDateTime(Data[1]);

            System.Guid? HolidayQID = null;
            if (Data[2].Length != 0)
                HolidayQID = new Guid(Data[2]);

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

            iCore.HR.Att.iHrT_Employee_Activities emp_Act = new iCore.HR.Att.iHrT_Employee_Activities(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = emp_Act.GetView(
                    EmployeeQID,
                    EmployeeDate,
                    HolidayQID,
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
        public string HR_Att_Employee_Activities_Qry(string[] Credential, string[] Data)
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
            if (Data[0].Length != 0 && Data[0] != null)
                //if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.DateTime? EmployeeDate = null;
            if (Data[1].Length != 0)
                EmployeeDate = Convert.ToDateTime(Data[1]);


            System.Guid? HolidayQID = null;
            if (Data[2].Length != 0)
                HolidayQID = new Guid(Data[2]);


            System.Guid? iAccountQID = null;
            //if (Data[3].Length != 0)
            //    iAccountQID = new Guid(Data[3]);

            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[3].Length != 0)
                Top = Data[3];

            System.String Where = null;
            if (Data[4].Length != 0)
                Where = Data[4];


            System.String Keyword = null;
            if (Data[5].Length != 0)
                Keyword = Data[5];


            System.String Order = null;
            if (Data[6].Length != 0)
                Order = Data[6];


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


            iCore.HR.Att.iHrT_Employee_Activities emp_Act = new iCore.HR.Att.iHrT_Employee_Activities(Hallmark);
            #region Employee_Activities
            try
            {
                #region  iHrT_Employee_Activities_Sp_Qry
                emp_Act.iHrT_Employee_Activities_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    EmployeeDate,
                    HolidayQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top,
                    Where,
                    Keyword,
                    Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            //     Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in emp_Act.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in emp_Act.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "BeforeOvertime" || dc.ColumnName == "AfterOvertime" || dc.ColumnName == "ActivityBeforeOvertime" || dc.ColumnName == "ActivityAfterOvertime" || dc.ColumnName == "RealWorkTime" || dc.ColumnName == "ActivityTime" || dc.ColumnName == "EarlyTime" || dc.ColumnName == "ActivityLateTime" || dc.ColumnName == "ActivityEarlyTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GeTimeSpanValue(data);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion

            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iHrT_Employee_Activities_Fn_Count  
                TotalRecordsNo = emp_Act.iHrT_Employee_Activities_Fn_Count(null, null);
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
            int? ResultOfRecords = 0;
            try
            {
                #region iHrT_Employee_Activities_Sp_Qry_Count  
                emp_Act.iHrT_Employee_Activities_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     EmployeeQID,
                                     EmployeeDate,
                                     HolidayQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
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


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string HR_Att_Employee_Activitie_Ins(string[] Credential, string[] Data)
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

            System.DateTime? EmployeeDate = null;
            if (Data[1].Length != 0)
                EmployeeDate = Convert.ToDateTime(Data[1]);

            System.Boolean? Off = null;
            if (Data[2].Length != 0)
                Off = Convert.ToBoolean(Data[2]);

            System.Guid? HolidayQID = null;
            if (Data[3].Length != 0)
                HolidayQID = new Guid(Data[3]);

            System.TimeSpan? BeforeOvertime = null;
            if (Data[4].Length != 0)
                BeforeOvertime = TimeSpan.Parse(Data[4]);

            System.TimeSpan? AfterOvertime = null;
            if (Data[5].Length != 0)
                AfterOvertime = TimeSpan.Parse(Data[5]);

            System.TimeSpan? ActivityBeforeOvertime = null;
            if (Data[6].Length != 0)
                ActivityBeforeOvertime = TimeSpan.Parse(Data[6]);

            System.TimeSpan? ActivityAfterOvertime = null;
            if (Data[7].Length != 0)
                ActivityAfterOvertime = TimeSpan.Parse(Data[7]);

            System.TimeSpan? RealWorkTime = null;
            if (Data[8].Length != 0)
                RealWorkTime = TimeSpan.Parse(Data[8]);
            //TimeSpan.FromTicks

            System.TimeSpan? ActivityTime = null;
            if (Data[9].Length != 0)
                ActivityTime = TimeSpan.Parse(Data[9]);

            System.TimeSpan? LateTime = null;
            if (Data[10].Length != 0)
                LateTime = TimeSpan.Parse(Data[10]);

            System.TimeSpan? EarlyTime = null;
            if (Data[11].Length != 0)
                EarlyTime = TimeSpan.Parse(Data[11]);

            System.TimeSpan? ActivityLateTime = null;
            if (Data[12].Length != 0)
                ActivityLateTime = TimeSpan.Parse(Data[12]);

            System.TimeSpan? ActivityEarlyTime = null;
            if (Data[13].Length != 0)
                ActivityEarlyTime = TimeSpan.Parse(Data[13]);

            System.Boolean? Absent = null;
            if (Data[14].Length != 0)
                Absent = Convert.ToBoolean(Data[14]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrE-Employee-Activities";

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

            iCore.HR.Att.iHrT_Employee_Activities emp_Act = new iCore.HR.Att.iHrT_Employee_Activities(Hallmark);
            try
            {
                emp_Act.iHrT_Employee_Activities_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    EmployeeDate,
                    Off,
                    HolidayQID,
                    BeforeOvertime,
                    AfterOvertime,
                    ActivityBeforeOvertime,
                    ActivityAfterOvertime,
                    RealWorkTime,
                    ActivityTime,
                    LateTime,
                    EarlyTime,
                    ActivityLateTime,
                    ActivityEarlyTime,
                    Absent,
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
            result += Get_HR_Att_emp_Act_Qry(EmployeeQID);
            result += "\n}";
            return result;
        }

        string Get_HR_Att_emp_Act_Qry(System.Guid? EmployeeQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.DateTime? EmployeeDate = null;
            System.Guid? HolidayQID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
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

            iCore.HR.Att.iHrT_Employee_Activities emp_Act = new iCore.HR.Att.iHrT_Employee_Activities(Hallmark);

            try
            {
                emp_Act.iHrT_Employee_Activities_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    EmployeeDate,
                    HolidayQID,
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
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in emp_Act.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in emp_Act.Columns)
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
        public string HR_Att_emp_Act_upd(string[] Credential, string[] Data)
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

            System.DateTime? EmployeeDate = null;
            if (Data[2].Length != 0)
                EmployeeDate = Convert.ToDateTime(Data[2]);

            System.DateTime? DateOld = null;
            if (Data[3].Length != 0)
                DateOld = Convert.ToDateTime(Data[3]);

            System.Boolean? Off = null;
            if (Data[4].Length != 0)
                Off = Convert.ToBoolean(Data[4]);

            System.Guid? HolidayQID = null;
            if (Data[5].Length != 0)
                HolidayQID = new Guid(Data[5]);

            System.TimeSpan? BeforeOvertime = null;
            if (Data[6].Length != 0)
                BeforeOvertime = TimeSpan.Parse(Data[6]);

            System.TimeSpan? AfterOvertime = null;
            if (Data[7].Length != 0)
                AfterOvertime = TimeSpan.Parse(Data[7]);

            System.TimeSpan? ActivityBeforeOvertime = null;
            if (Data[8].Length != 0)
                ActivityBeforeOvertime = TimeSpan.Parse(Data[8]);

            System.TimeSpan? ActivityAfterOvertime = null;
            if (Data[9].Length != 0)
                ActivityAfterOvertime = TimeSpan.Parse(Data[9]);

            System.TimeSpan? RealWorkTime = null;
            if (Data[10].Length != 0)
                RealWorkTime = TimeSpan.Parse(Data[10]);

            System.TimeSpan? ActivityTime = null;
            if (Data[11].Length != 0)
                ActivityTime = TimeSpan.Parse(Data[11]);

            System.TimeSpan? LateTime = null;
            if (Data[12].Length != 0)
                LateTime = TimeSpan.Parse(Data[12]);

            System.TimeSpan? EarlyTime = null;
            if (Data[13].Length != 0)
                EarlyTime = TimeSpan.Parse(Data[13]);

            System.TimeSpan? ActivityLateTime = null;
            if (Data[14].Length != 0)
                ActivityLateTime = TimeSpan.Parse(Data[14]);

            System.TimeSpan? ActivityEarlyTime = null;
            if (Data[15].Length != 0)
                ActivityEarlyTime = TimeSpan.Parse(Data[15]);

            System.Boolean? Absent = null;
            if (Data[16].Length != 0)
                Absent = Convert.ToBoolean(Data[16]);

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iHrE-Employee-Activities";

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

            iCore.HR.Att.iHrT_Employee_Activities emp_Act = new iCore.HR.Att.iHrT_Employee_Activities(Hallmark);

            try
            {
                emp_Act.iHrT_Employee_Activities_Sp_Upd(
                    EmployeeQID,
                    EmployeeQIDOld,
                    EmployeeDate,
                    DateOld,
                    Off,
                    HolidayQID,
                    BeforeOvertime,
                    AfterOvertime,
                    ActivityBeforeOvertime,
                    ActivityAfterOvertime,
                    RealWorkTime,
                    ActivityTime,
                    LateTime,
                    EarlyTime,
                    ActivityLateTime,
                    ActivityEarlyTime,
                    Absent,
                    iAccountQID,
                    iModify,
                    iModifyTime,
                    iModifySystem,
                    iModifyDevice,
                     iUser,
                    ref iMessage,
                    ref iMessageText
                    );

                //iMessageText = "Number of effected rows is " + emp_Act.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            //  result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_HR_Att_emp_Act_Qry(EmployeeQID);
            result += "\n}";
            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string HR_Att_emp_Act_del(string[] Credential, string[] Data)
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

            System.DateTime? EmployeeDate = null;
            if (Data[1].Length != 0)
                EmployeeDate = Convert.ToDateTime(Data[1]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[2].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[2]);

            System.Int32? iReference = null;
            if (Data[3].Length != 0)
                iReference = Convert.ToInt32(Data[3]);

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
            iCore.HR.Att.iHrT_Employee_Activities emp_Act = new iCore.HR.Att.iHrT_Employee_Activities(Hallmark);

            try
            {
                emp_Act.iHrT_Employee_Activities_Sp_Del(
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    EmployeeDate,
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


            foreach (System.Data.DataRow dr in emp_Act.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in emp_Act.Columns)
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
        public string HR_Att_emp_Act_Qry_Count(string[] Credential, string[] Data)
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

            System.DateTime? EmployeeDate = null;
            if (Data[1].Length != 0)
                EmployeeDate = Convert.ToDateTime(Data[1]);

            System.Guid? HolidayQID = null;
            if (Data[2].Length != 0)
                HolidayQID = new Guid(Data[2]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[1].Length != 0)
                Where = Data[1];

            System.String Keyword = null;
            if (Data[3].Length != 0)
                Keyword = Data[3];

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
            iCore.HR.Att.iHrT_Employee_Activities emp_Act = new iCore.HR.Att.iHrT_Employee_Activities(Hallmark);
            try
            {
                emp_Act.iHrT_Employee_Activities_Sp_Qry_Count(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    EmployeeDate,
                    HolidayQID,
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

            foreach (System.Data.DataRow dr in emp_Act.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in emp_Act.Columns)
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
        public string Employee_Activities_Sp_Calc_Period(string[] Credential, string[] Data)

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

            System.Guid? YearQID = null;
            if (Data[1].Length != 0)
                YearQID = new Guid(Data[1]);

            System.Guid? PeriodQID = null;
            if (Data[2].Length != 0)
                PeriodQID = new Guid(Data[2]);

            System.DateTime? FromDate = null;
            if (Data[3].Length != 0)
                FromDate = Convert.ToDateTime(Data[3]);


            System.DateTime? ToDate = null;
            if (Data[4].Length != 0)
                ToDate = Convert.ToDateTime(Data[4]);

            System.Guid? iAccountQID = null;

            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String iUser = UserName;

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

            iCore.HR.Att.iHrT_Employee_Activities emp_Act = new iCore.HR.Att.iHrT_Employee_Activities(Hallmark);

            try
            {
                emp_Act.iHrT_Employee_Activities_Sp_Calc_Period(
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    YearQID,
                    PeriodQID,
                    FromDate,
                    ToDate,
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
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message.Replace("\n", "").Replace("\r", "") + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;

            foreach (System.Data.DataRow dr in emp_Act.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in emp_Act.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            string msg = "";

            if (!string.IsNullOrEmpty(iMessageText))
            {
                msg = iMessageText.Replace("\r", " ").Replace("\n", " ");
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + msg + "\"";

            result += "\n}";

            return result;

        }
    }
}
