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
    /// Summary description for Week_Plan_Shifts
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Week_Plan_Shifts : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Week_Plan_Shifts()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }
        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "PlanQID": result = true; break;
                case "ShiftQID": result = true; break;
                case "DayRef": result = true; break;
                case "Start": result = true; break;
                case "End": result = true; break;
                case "In": result = true; break;
                case "Out": result = true; break;
                case "Notes": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangNotes": result = true; break;
                case "PlanQID_Name": result = true; break;
                case "iLangPlanQID_Name": result = true; break;
                case "ShiftQID_Name": result = true; break;
                case "iLangShiftQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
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

            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);


            System.Guid? ShiftQID = null;
            if (Data[1].Length != 0)
                ShiftQID = new Guid(Data[1]);

            System.DateTime? DayRef = null;
            if (Data[2].Length != 0)
                DayRef = Convert.ToDateTime(Data[2]);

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

            iCore.HR.Att.iHrT_Week_Plan_Shifts week_plan_shift = new iCore.HR.Att.iHrT_Week_Plan_Shifts(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = week_plan_shift.GetOrigin(
                    PlanQID,
                    ShiftQID,
                    DayRef,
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

            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);

            System.Guid? ShiftQID = null;
            if (Data[1].Length != 0)
                ShiftQID = new Guid(Data[1]);

            System.DateTime? DayRef = null;
            if (Data[1].Length != 0)
                DayRef = Convert.ToDateTime(Data[1]);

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

            iCore.HR.Att.iHrT_Week_Plan_Shifts week_plan_shift = new iCore.HR.Att.iHrT_Week_Plan_Shifts(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = week_plan_shift.GetView(
                    PlanQID,
                    ShiftQID,
                    DayRef,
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
        public string HR_Att_Week_Plan_Shift_Qry(string[] Credential, string[] Data)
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

            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);

            System.Guid? ShiftQID = null;
            if (Data[1].Length != 0)
                ShiftQID = new Guid(Data[1]);


            System.DateTime? DayRef = null;
            if (Data[2].Length != 0)
                DayRef = Convert.ToDateTime(Data[2]);

            System.Guid? iAccountQID = null;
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

            iCore.HR.Att.iHrT_Week_Plan_Shifts week_plan_shift = new iCore.HR.Att.iHrT_Week_Plan_Shifts(Hallmark);
            try
            {
                week_plan_shift.iHrT_Week_Plan_Shifts_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    PlanQID,
                    ShiftQID,
                    DayRef,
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


            foreach (System.Data.DataRow dr in week_plan_shift.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in week_plan_shift.Columns)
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
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string HR_Att_week_plan_shift_Ins(string[] Credential, string[] Data)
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


            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);


            System.Guid? ShiftQID = null;
            if (Data[1].Length != 0)
                ShiftQID = new Guid(Data[1]);

            System.DateTime? DayRef = null;
            if (Data[2].Length != 0)
                DayRef = Convert.ToDateTime(Data[2]);


            System.TimeSpan? Start = null;
            if (Data[3].Length != 0)
                Start = TimeSpan.Parse(Data[3]);

            System.TimeSpan? End = null;
            if (Data[4].Length != 0)
                End = TimeSpan.Parse(Data[4]);

            System.Boolean? In = null;
            if (Data[5].Length != 0)
                In = Convert.ToBoolean(Data[5]);

            System.Boolean? Out = null;
            if (Data[6].Length != 0)
                Out = Convert.ToBoolean(Data[6]);

            System.String Notes = null;
            if (Data[7].Length != 0)
                Notes = Data[7];

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrE-Week-Plan-Shifts";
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

            iCore.HR.Att.iHrT_Week_Plan_Shifts week_plan_shift = new iCore.HR.Att.iHrT_Week_Plan_Shifts(Hallmark);


            try
            {
                week_plan_shift.iHrT_Week_Plan_Shifts_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    PlanQID,
                    ShiftQID,
                    DayRef,
                    Start,
                    End,
                    In,
                    Out,
                    Notes,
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
            result += Get_HR_Att_week_plan_shift_Qry(PlanQID);
            result += "\n}";
            return result;
        }

        string Get_HR_Att_week_plan_shift_Qry(System.Guid? PlanQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ShiftQID = null;
            System.DateTime? DayRef = null;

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

            iCore.HR.Att.iHrT_Week_Plan_Shifts week_plan_shift = new iCore.HR.Att.iHrT_Week_Plan_Shifts(Hallmark);

            try
            {
                week_plan_shift.iHrT_Week_Plan_Shifts_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    PlanQID,
                    ShiftQID,
                    DayRef,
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


            foreach (System.Data.DataRow dr in week_plan_shift.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in week_plan_shift.Columns)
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
        public string HR_Att_week_plan_shift_upd(string[] Credential, string[] Data)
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

            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);

            System.Guid? PlanQIDOld = null;
            if (Data[1].Length != 0)
                PlanQIDOld = new Guid(Data[1]);

            System.Guid? ShiftQID = null;
            if (Data[2].Length != 0)
                ShiftQID = new Guid(Data[2]);

            System.Guid? ShiftQIDOld = null;
            if (Data[3].Length != 0)
                ShiftQIDOld = new Guid(Data[3]);


            System.DateTime? DayRef = null;
            if (Data[4].Length != 0)
                DayRef = Convert.ToDateTime(Data[4]);

            System.DateTime? DayRefOld = null;
            if (Data[5].Length != 0)
                DayRefOld = Convert.ToDateTime(Data[5]);

            System.TimeSpan? Start = null;
            if (Data[6].Length != 0)
                Start = TimeSpan.Parse(Data[6]);

            System.TimeSpan? End = null;
            if (Data[7].Length != 0)
                End = TimeSpan.Parse(Data[7]);

            System.Boolean? In = null;
            if (Data[8].Length != 0)
                In = Convert.ToBoolean(Data[8]);

            System.Boolean? Out = null;
            if (Data[9].Length != 0)
                Out = Convert.ToBoolean(Data[9]);

            System.String Notes = null;
            if (Data[10].Length != 0)
                Notes = Data[10];

            System.Guid? iAccountQID = null;           

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iHrE-Week-Plan-Shifts";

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

            iCore.HR.Att.iHrT_Week_Plan_Shifts week_plan_shift = new iCore.HR.Att.iHrT_Week_Plan_Shifts(Hallmark);

            try
            {
                week_plan_shift.iHrT_Week_Plan_Shifts_Sp_Upd(
                    PlanQID,
                    PlanQIDOld,
                    ShiftQID,
                    ShiftQIDOld,
                    DayRef,
                    DayRefOld,
                    Start,
                    End,
                    In,
                    Out,
                    Notes,
                    iAccountQID,
                    iModify,
                    iModifyTime,
                    iModifySystem,
                    iModifyDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText) ;

                iMessageText = "Number of effected rows is " + week_plan_shift.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_HR_Att_week_plan_shift_Qry(PlanQID);
            result += "\n}";
            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string HR_Att_week_plan_shift_del(string[] Credential, string[] Data)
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

            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);

            System.Guid? ShiftQID = null;
            if (Data[1].Length != 0)
                ShiftQID = new Guid(Data[1]);

            System.DateTime? DayRef = null;
            if (Data[2].Length != 0)
                DayRef = Convert.ToDateTime(Data[2]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[3].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[3]);

            System.Int32? iReference = null;
            if (Data[4].Length != 0)
                iReference = Convert.ToInt32(Data[4]);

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

            iCore.HR.Att.iHrT_Week_Plan_Shifts week_plan_shift = new iCore.HR.Att.iHrT_Week_Plan_Shifts(Hallmark);

            try
            {
                week_plan_shift.iHrT_Week_Plan_Shifts_Sp_Del(
                    iSession,
                    iLang,
                    ref iProcess,
                    PlanQID,
                    ShiftQID,
                    DayRef,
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


            foreach (System.Data.DataRow dr in week_plan_shift.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in week_plan_shift.Columns)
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
        public string HR_Att_week_plan_shift_Qry_Count(string[] Credential, string[] Data)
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

            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);

            System.Guid? ShiftQID = null;
            if (Data[1].Length != 0)
                ShiftQID = new Guid(Data[1]);

            System.DateTime? DayRef = null;
            if (Data[2].Length != 0)
                DayRef = Convert.ToDateTime(Data[2]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[3].Length != 0)
                Where = Data[3];

            System.String Keyword = null;
            if (Data[4].Length != 0)
                Keyword = Data[4];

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

            iCore.HR.Att.iHrT_Week_Plan_Shifts week_plan_shift = new iCore.HR.Att.iHrT_Week_Plan_Shifts(Hallmark);
            try
            {
                week_plan_shift.iHrT_Week_Plan_Shifts_Sp_Qry_Count(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    PlanQID,
                    ShiftQID,
                    DayRef,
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

            foreach (System.Data.DataRow dr in week_plan_shift.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in week_plan_shift.Columns)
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
    }
}
