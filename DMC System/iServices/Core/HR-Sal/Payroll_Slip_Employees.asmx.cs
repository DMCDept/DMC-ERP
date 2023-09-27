using System;
using System.Collections.Generic;
using System.Linq;
using System.ServiceModel.Web;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Services;

namespace DMC_System.iServices.Core.HR_Sal
{
    /// <summary>
    /// Summary description for Payroll_Slip_Employees
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Payroll_Slip_Employees : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Payroll_Slip_Employees()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }
        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "YearQID": result = true; break;
                case "PeriodQID": result = true; break;
                case "SID": result = true; break;
                case "EmployeeQID": result = true; break;
                case "GrossValue": result = true; break;
                case "LocalGrossValue": result = true; break;
                case "Earning": result = true; break;
                case "LocalEarning": result = true; break;
                case "Deduction": result = true; break;
                case "LocalDeduction": result = true; break;
                case "Positive": result = true; break;
                case "LocalPositive": result = true; break;
                case "Negative": result = true; break;
                case "LocalNegative": result = true; break;
                case "NetValue": result = true; break;
                case "LocalNetValue": result = true; break;
                case "Paid": result = true; break;
                case "LocalPaid": result = true; break;
                case "Neither": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "EmployeeQID_iUID": result = true; break;
                case "iLangEmployeeQID_iUID": result = true; break;
                case "SID_iEntryTime": result = true; break;
                case "iLangSID_iEntryTime": result = true; break;
                case "YearQID_Name": result = true; break;
                case "iLangYearQID_Name": result = true; break;
                case "PeriodQID_Name": result = true; break;
                case "iLangPeriodQID_Name": result = true; break;
                case "Employee_Name": result = true; break;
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

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? EmployeeQID = null;
            if (Data[3].Length != 0)
                EmployeeQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.Sal.iHrS_Payroll_Slip_Employees iHrS_Payroll_Slip_Employees = new iCore.HR.Sal.iHrS_Payroll_Slip_Employees(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = iHrS_Payroll_Slip_Employees.GetOrigin(
                    YearQID,
                    PeriodQID,
                    SID,
                    EmployeeQID,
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

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? EmployeeQID = null;
            if (Data[3].Length != 0)
                EmployeeQID = new Guid(Data[3]);


            System.Guid? iAccountQID = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

           iCore.HR.Sal.iHrS_Payroll_Slip_Employees iHrS_Payroll_Slip_Employees = new iCore.HR.Sal.iHrS_Payroll_Slip_Employees(Hallmark);
           
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = iHrS_Payroll_Slip_Employees.GetView(
                   YearQID,
                   PeriodQID,
                   SID,
                   EmployeeQID,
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
        public string Sal_Payroll_Slip_Employees_Qry(string[] Credential, string[] Data)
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


            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? EmployeeQID = null;
            if (Data[3].Length != 0)
                EmployeeQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[4].Length != 0)
                Top = Data[4];

            System.String Where = null;
            if (Data[5].Length != 0)
                Where = Data[5];


            System.String Keyword = null;
            if (Data[6].Length != 0)
                Keyword = Data[6];


            System.String Order = null;
            if (Data[7].Length != 0)
                Order = Data[7];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

           iCore.HR.Sal.iHrS_Payroll_Slip_Employees iHrS_Payroll_Slip_Employees = new iCore.HR.Sal.iHrS_Payroll_Slip_Employees(Hallmark);

            try
            {
                iHrS_Payroll_Slip_Employees.iHrS_Payroll_Slip_Employees_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    YearQID,
                    PeriodQID,
                    SID,
                    EmployeeQID,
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


            foreach (System.Data.DataRow dr in iHrS_Payroll_Slip_Employees.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrS_Payroll_Slip_Employees.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    string fielddata;

                    if (dc.ColumnName == "StartTime" || dc.ColumnName == "EndTime")
                        fielddata = Convert.ToDateTime(dr[dc.ColumnName]).ToString("yyyy-MM-dd HH:mm");
                    else
                        fielddata = formatDataType.GetValue(dr[dc.ColumnName]);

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
        public string Sal_Payroll_Slip_Employees_Ins(string[] Credential, string[] Data)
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

                   
            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? EmployeeQID = null;
            if (Data[3].Length != 0)
                EmployeeQID = new Guid(Data[3]);

            System.Decimal? GrossValue = null;
            if (Data[4].Length != 0)
                GrossValue = Convert.ToDecimal(Data[4]);

            System.Decimal? LocalGrossValue = null;
            if (Data[5].Length != 0)
                LocalGrossValue = Convert.ToDecimal(Data[5]);

            System.Decimal? Earning = null;
            if (Data[6].Length != 0)
                Earning = Convert.ToDecimal(Data[6]);

            System.Decimal? LocalEarning = null;
            if (Data[7].Length != 0)
                LocalEarning = Convert.ToDecimal(Data[7]);

            System.Decimal? Deduction = null;
            if (Data[8].Length != 0)
                Deduction = Convert.ToDecimal(Data[8]);

            System.Decimal? LocalDeduction = null;
            if (Data[9].Length != 0)
                LocalDeduction = Convert.ToDecimal(Data[9]);

            System.Decimal? Positive = null;
            if (Data[10].Length != 0)
                Positive = Convert.ToDecimal(Data[10]);

            System.Decimal? LocalPositive = null;
            if (Data[11].Length != 0)
                LocalPositive = Convert.ToDecimal(Data[11]);

            System.Decimal? Negative = null;
            if (Data[12].Length != 0)
                Negative = Convert.ToDecimal(Data[12]);

            System.Decimal? LocalNegative = null;
            if (Data[13].Length != 0)
                LocalNegative = Convert.ToDecimal(Data[13]);

            System.Decimal? NetValue = null;
            if (Data[14].Length != 0)
                NetValue = Convert.ToDecimal(Data[14]);

            System.Decimal? LocalNetValue = null;
            if (Data[15].Length != 0)
                LocalNetValue = Convert.ToDecimal(Data[15]);

            System.Decimal? Paid = null;
            if (Data[16].Length != 0)
                Paid = Convert.ToDecimal(Data[16]);

            System.Decimal? LocalPaid = null;
            if (Data[17].Length != 0)
                LocalPaid = Convert.ToDecimal(Data[17]);

            System.Int32? Neither = null;
            if (Data[18].Length != 0)
                Neither = Convert.ToInt32(Data[18]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-week-plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.Sal.iHrS_Payroll_Slip_Employees iHrS_Payroll_Slip_Employees = new iCore.HR.Sal.iHrS_Payroll_Slip_Employees(Hallmark);

            try
            {
                iHrS_Payroll_Slip_Employees.iHrS_Payroll_Slip_Employees_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    YearQID,
                    PeriodQID,
                    SID,
                    EmployeeQID,
                    GrossValue,
                    LocalGrossValue,
                    Earning,
                    LocalEarning,
                    Deduction,
                    LocalDeduction,
                    Positive,
                    LocalPositive,
                    Negative,
                    LocalNegative,
                    NetValue,
                    LocalNetValue,
                    Paid,
                    LocalPaid,
                    Neither,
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
            result += Get_iSal_Payroll_Slip_Employees_Qry(YearQID,PeriodQID,SID,EmployeeQID);
            result += "\n}";
            return result;
        }

        string Get_iSal_Payroll_Slip_Employees_Qry(System.Guid? YearQID, System.Guid? PeriodQID, System.Int32? SID, System.Guid? EmployeeQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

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
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.Sal.iHrS_Payroll_Slip_Employees iHrS_Payroll_Slip_Employees = new iCore.HR.Sal.iHrS_Payroll_Slip_Employees(Hallmark);

            try
            {
                iHrS_Payroll_Slip_Employees.iHrS_Payroll_Slip_Employees_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    YearQID,
                    PeriodQID,
                    SID,
                    EmployeeQID,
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


            foreach (System.Data.DataRow dr in iHrS_Payroll_Slip_Employees.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrS_Payroll_Slip_Employees.Columns)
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
        public string Sal_Payroll_Slip_Employees_upd(string[] Credential, string[] Data)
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

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? YearQIDOld = null;
            if (Data[1].Length != 0)
                YearQIDOld = new Guid(Data[1]);

            System.Guid? PeriodQID = null;
            if (Data[2].Length != 0)
                PeriodQID = new Guid(Data[2]);

            System.Guid? PeriodQIDOld = null;
            if (Data[3].Length != 0)
                PeriodQIDOld = new Guid(Data[3]);

            System.Int32? SID = null;
            if (Data[4].Length != 0)
                SID = Convert.ToInt32(Data[4]);

            System.Int32? SIDOld = null;
            if (Data[5].Length != 0)
                SIDOld = Convert.ToInt32(Data[5]);

            System.Guid? EmployeeQID = null;
            if (Data[6].Length != 0)
                EmployeeQID = new Guid(Data[6]);

            System.Guid? EmployeeQIDOld = null;
            if (Data[7].Length != 0)
                EmployeeQIDOld = new Guid(Data[7]);

            System.Decimal? GrossValue = null;
            if (Data[8].Length != 0)
                GrossValue = Convert.ToDecimal(Data[8]);

            System.Decimal? LocalGrossValue = null;
            if (Data[9].Length != 0)
                LocalGrossValue = Convert.ToDecimal(Data[9]);

            System.Decimal? Earning = null;
            if (Data[10].Length != 0)
                Earning = Convert.ToDecimal(Data[10]);

            System.Decimal? LocalEarning = null;
            if (Data[11].Length != 0)
                LocalEarning = Convert.ToDecimal(Data[11]);

            System.Decimal? Deduction = null;
            if (Data[12].Length != 0)
                Deduction = Convert.ToDecimal(Data[12]);

            System.Decimal? LocalDeduction = null;
            if (Data[13].Length != 0)
                LocalDeduction = Convert.ToDecimal(Data[13]);

            System.Decimal? Positive = null;
            if (Data[14].Length != 0)
                Positive = Convert.ToDecimal(Data[14]);

            System.Decimal? LocalPositive = null;
            if (Data[15].Length != 0)
                LocalPositive = Convert.ToDecimal(Data[15]);

            System.Decimal? Negative = null;
            if (Data[16].Length != 0)
                Negative = Convert.ToDecimal(Data[16]);

            System.Decimal? LocalNegative = null;
            if (Data[17].Length != 0)
                LocalNegative = Convert.ToDecimal(Data[17]);

            System.Decimal? NetValue = null;
            if (Data[18].Length != 0)
                NetValue = Convert.ToDecimal(Data[18]);

            System.Decimal? LocalNetValue = null;
            if (Data[19].Length != 0)
                LocalNetValue = Convert.ToDecimal(Data[19]);

            System.Decimal? Paid = null;
            if (Data[20].Length != 0)
                Paid = Convert.ToDecimal(Data[20]);

            System.Decimal? LocalPaid = null;
            if (Data[21].Length != 0)
                LocalPaid = Convert.ToDecimal(Data[21]);

            System.Int32? Neither = null;
            if (Data[22].Length != 0)
                Neither = Convert.ToInt32(Data[22]);

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iHrT-week-Plans";

            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.Sal.iHrS_Payroll_Slip_Employees iHrS_Payroll_Slip_Employees = new iCore.HR.Sal.iHrS_Payroll_Slip_Employees(Hallmark);

            try
            {
                iHrS_Payroll_Slip_Employees.iHrS_Payroll_Slip_Employees_Sp_Upd(
                    iSession,
                    iLang,
                    ref iProcess,
                    YearQID,
                    YearQIDOld,
                    PeriodQID,
                    PeriodQIDOld,
                    SID,
                    SIDOld,
                    EmployeeQID,
                    EmployeeQIDOld,
                    GrossValue,
                    LocalGrossValue,
                    Earning,
                    LocalEarning,
                    Deduction,
                    LocalDeduction,
                    Positive,
                    LocalPositive,
                    Negative,
                    LocalNegative,
                    NetValue,
                    LocalNetValue,
                    Paid,
                    LocalPaid,
                    Neither,
                    iAccountQID,
                    iModify,
                    iModifyTime,
                    iModifySystem,
                    iModifyDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + iHrS_Payroll_Slip_Employees.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iSal_Payroll_Slip_Employees_Qry(YearQID, PeriodQID, SID, EmployeeQID);
            result += "\n}";
            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Sal_Payroll_Slip_Employees_del(string[] Credential, string[] Data)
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

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? EmployeeQID = null;
            if (Data[3].Length != 0)
                EmployeeQID = new Guid(Data[3]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;

            if (Data[4].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[4]);

            System.Int32? iReference = null;
            if (Data[5].Length != 0)
                iReference = Convert.ToInt32(Data[5]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.Sal.iHrS_Payroll_Slip_Employees iHrS_Payroll_Slip_Employees = new iCore.HR.Sal.iHrS_Payroll_Slip_Employees(Hallmark);

            try
            {
                iHrS_Payroll_Slip_Employees.iHrS_Payroll_Slip_Employees_Sp_Del(
                    iSession,
                    iLang,
                    ref iProcess,
                    YearQID,
                    PeriodQID,
                    SID,
                    EmployeeQID,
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


            foreach (System.Data.DataRow dr in iHrS_Payroll_Slip_Employees.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrS_Payroll_Slip_Employees.Columns)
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
        public string Sal_Payroll_Slip_Employees_Qry_Count(string[] Credential, string[] Data)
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

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? EmployeeQID = null;
            if (Data[3].Length != 0)
                EmployeeQID = new Guid(Data[3]);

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
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.HR.Sal.iHrS_Payroll_Slip_Employees iHrS_Payroll_Slip_Employees = new iCore.HR.Sal.iHrS_Payroll_Slip_Employees(Hallmark);
            try
            {
                iHrS_Payroll_Slip_Employees.iHrS_Payroll_Slip_Employees_Sp_Qry_Count(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    YearQID,
                    PeriodQID,
                    SID,
                    EmployeeQID,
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

            foreach (System.Data.DataRow dr in iHrS_Payroll_Slip_Employees.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrS_Payroll_Slip_Employees.Columns)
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
        public string Sal_Payroll_Slip_Employees_Calc(string[] Credential, string[] Data)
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

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? EmployeeQID = null;
            if (Data[3].Length != 0)
                EmployeeQID = new Guid(Data[3]);

            System.Boolean? Payroll = null;
            if (Data[4].Length != 0)
                Payroll = Convert.ToBoolean(Data[4]);

            System.Boolean? ActivityDetails = null;
            if (Data[5].Length != 0)
                ActivityDetails = Convert.ToBoolean(Data[5]);

            System.Boolean? Activities = null;
            if (Data[6].Length != 0)
                Activities = Convert.ToBoolean(Data[6]);

            System.Boolean? Loan = null;
            if (Data[7].Length != 0)
                Loan = Convert.ToBoolean(Data[7]);

            System.Boolean? Formula = null;
            if (Data[8].Length != 0)
                Formula = Convert.ToBoolean(Data[8]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.HR.Sal.iHrS_Payroll_Slip_Employees iHrS_Payroll_Slip_Employees = new iCore.HR.Sal.iHrS_Payroll_Slip_Employees(Hallmark);
            try
            {
                iHrS_Payroll_Slip_Employees.iHrS_Payroll_Slip_Employees_Sp_Calc(
                    iSession,
                    iLang,
                    ref iProcess,
                    YearQID,
                    PeriodQID,
                    ref SID,
                    EmployeeQID,
                    Payroll,
                    ActivityDetails,
                    Activities,
                    Loan,
                    Formula,
                    iAccountQID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;

            foreach (System.Data.DataRow dr in iHrS_Payroll_Slip_Employees.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrS_Payroll_Slip_Employees.Columns)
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
