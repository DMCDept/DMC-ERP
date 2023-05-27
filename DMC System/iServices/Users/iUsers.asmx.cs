using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Users
{
    /// <summary>
    /// Summary description for iUsers
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class iUsers : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        // System.Guid CurrentEmployeeQID = new Guid();
        iCore.Settings.Languages languages;

        public iUsers()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string CurrentContact_ByUserName(string[] Credential)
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

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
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

            System.Guid? AccountQID = null;
            System.String currentUserName = UserName;

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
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
                AccountQID = (Guid)iAcc["iQID"];
            }
            #endregion


            #region GetContact
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> Contactrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Contactrow;
            if (currentUserName != null)
            {

                iCore.Cnt.iCnt_Contacts Contacts = new iCore.Cnt.iCnt_Contacts(Hallmark);

                Contacts.iCnt_Contacts_Sp_Qry(ref iAffectedRowsNo,
                                                iSession,
                                                iLang,
                                                ref iProcess,
                                                null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, AccountQID,
                                                iUser,
                                                ref iMessage,
                                                ref iMessageText,
                                                null,
                                                "[UserName] like '%" + currentUserName + "%'",
                                                null,
                                                Order);

                foreach (System.Data.DataRow dr in Contacts.Rows)
                {
                    Contactrow = new Dictionary<string, string>();

                    foreach (System.Data.DataColumn dc in Contacts.Columns)
                    {
                        if (AcceptContact(dc.ColumnName))
                            Contactrow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                    }

                    Contactrows.Add(Contactrow);
                }
            }
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iUserName\":";
            result += Js.Serialize(currentUserName);
            result += ",\"iContact\":";
            result += Js.Serialize(Contactrows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string CurrentActivityYear(string[] Credential)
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

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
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
            System.String currentYear = DateTime.Now.Year.ToString();
            System.Guid? AccountQID = null;
            System.Guid? iAccountQID = null;
            System.String Top = null;
            System.String Keyword = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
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
                AccountQID = (Guid)iAcc["iQID"];
            }
            #endregion


            #region GetYears
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> Yearrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Yearow;
            iCore.iHrP.iHrP_Years _Years = new iCore.iHrP.iHrP_Years(Hallmark);

            _Years.iHrP_Years_Sp_Qry(ref iAffectedRowsNo,
         iSession,
         iLang,
         ref iProcess,
         null,
         iAccountQID,
         iUser,
         ref iMessage,
         ref iMessageText,
         Top,
         null,
         //" EXISTS(SELECT * FROM[iHrS].[Payroll_Slip_Employees]  WHERE [EmployeeQID] = @EmployeeQID AND [iAccountQID] = @iAccountQID AND [YearQID] = T.[iQID])", 
         Keyword,
         Order
         );

            foreach (System.Data.DataRow dr in _Years.Rows)
            {
                Yearow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in _Years.Columns)
                {
                    if (AcceptYear(dc.ColumnName))
                        Yearow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                Yearrows.Add(Yearow);
            }
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iYear\":";
            result += Js.Serialize(Yearrows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string CurrentActivityPeriod(string[] Credential, string[] Data)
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

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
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
            System.Int32 currentMonth = DateTime.Now.Month;

            System.Guid? YearQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? iQID = null;
            System.Guid? iAccountQID = null;
            System.String Top = null;
            System.String Keyword = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Order = null;

           // DateTime today = DateTime.Now;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                //AccountQID = (Guid)iAcc["iQID"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion


            #region GetYear_PersonalPeriods
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> PeriodPersonalrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> PeriodPersonalrow;
            iCore.iHrP.iHrP_Year_Periods _Year_Periods = new iCore.iHrP.iHrP_Year_Periods(Hallmark);

            _Year_Periods.iHrP_Year_Periods_Sp_Qry(
            ref iAffectedRowsNo,
         iSession,
         iLang,
         ref iProcess,
         YearQID,
         iQID,
         iAccountQID,
         iUser,
         ref iMessage,
         ref iMessageText,
         Top,
         "PersonalFromDate <= '"+  DateTime.Now.ToString("yyyy-MM-dd") +"' AND PersonalToDate >= '"+ DateTime.Now.ToString("yyyy-MM-dd") +"'",
         Keyword,
         Order);


            foreach (System.Data.DataRow dr in _Year_Periods.Rows)
            {
                PeriodPersonalrow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in _Year_Periods.Columns)
                {
                    if (AcceptPeriods(dc.ColumnName))
                        PeriodPersonalrow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                PeriodPersonalrows.Add(PeriodPersonalrow);
            }
            #endregion

            #region GetYear_SalaryPeriods
            List<Dictionary<string, string>> SalaryPeriodrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> SalaryPeriodrow;

            _Year_Periods.iHrP_Year_Periods_Sp_Qry(
            ref iAffectedRowsNo,
         iSession,
         iLang,
         ref iProcess,
         YearQID,
         iQID,
         iAccountQID,
         iUser,
         ref iMessage,
         ref iMessageText,
         Top,
         "SalaryFromDate <= '" + DateTime.Now.ToString("yyyy-MM-dd") + "' AND SalaryToDate >= '" + DateTime.Now.ToString("yyyy-MM-dd") +"'",
         Keyword,
         Order);


            foreach (System.Data.DataRow dr in _Year_Periods.Rows)
            {
                SalaryPeriodrow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in _Year_Periods.Columns)
                {
                    if (AcceptPeriods(dc.ColumnName))
                        SalaryPeriodrow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                SalaryPeriodrows.Add(SalaryPeriodrow);
            }
            #endregion



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iPersonalPeriod\":";
            result += Js.Serialize(PeriodPersonalrows);
            result += ",\"iSalaryPeriod\":";
            result += Js.Serialize(SalaryPeriodrows);
            result += "\n}";
           
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iHrP_Year_Periods_Qry(string[] Credential, string[] Data)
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

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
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
            System.Int32 currentMonth = DateTime.Now.Month;

            System.Guid? YearQID = null;
            System.Guid? EmployeeQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.Guid? iQID = null;
            System.Guid? iAccountQID = null;
            System.String Top = null;
            // System.String Where = null;
            System.String Keyword = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            // System.String Order = null;
            System.String currentYear = DateTime.Now.Year.ToString();

            System.DateTime today = DateTime.Now;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            #region GetYear_PersonalPeriods
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> PeriodPersonalrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> PeriodPersonalrow;
            iCore.iHrP.iHrP_Year_Periods _Year_Periods = new iCore.iHrP.iHrP_Year_Periods(Hallmark);
            System.Data.DataTable PeriodPersonalelem = new System.Data.DataTable();
            _Year_Periods.iHrP_Year_Periods_Sp_Qry(
            ref iAffectedRowsNo,
         iSession,
         iLang,
         ref iProcess,
         YearQID,
         iQID,
         iAccountQID,
         iUser,
         ref iMessage,
         ref iMessageText,
         Top,
         "IsActivated = 1 AND IsClosed = 0 AND EXISTS(SELECT *  FROM [iHrS].[Payroll_Slip_Employees]  WHERE [EmployeeQID] = '" + EmployeeQID + "' AND [iAccountQID] = '" + iAccountQID + "' AND [YearQID] = [iHrP].[Year_Periods_V].[YearQID] AND [PeriodQID] = [iHrP].[Year_Periods_V].[iQID])",
         Keyword,
         "ORDER BY [iUID] ASC");
            PeriodPersonalelem = _Year_Periods.Clone();


            foreach (System.Data.DataRow dr in PeriodPersonalelem.Rows)
            {
                PeriodPersonalrow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in PeriodPersonalelem.Columns)
                {
                    if (AcceptPeriods(dc.ColumnName))
                        PeriodPersonalrow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                PeriodPersonalrows.Add(PeriodPersonalrow);
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iPeriods\":";
            result += Js.Serialize(PeriodPersonalrows);
            result += "\n}";

            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "AccountQID": result = true; break;
                case "UserName": result = true; break;
                case "IsAdmin": result = true; break;
                case "NeedContact": result = true; break;
                case "IsActive": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptYear(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "PersonalFromDate": result = true; break;
                case "PersonalToDate": result = true; break;
                case "SalaryFromDate": result = true; break;
                case "SalaryToDate": result = true; break;
                case "IsClosed": result = true; break;
                case "IsActivated": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptPeriods(string name)
        {
            bool result = false;
            switch (name)
            {
                case "YearQID": result = true; break;
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "PersonalFromDate": result = true; break;
                case "PersonalToDate": result = true; break;
                case "SalaryFromDate": result = true; break;
                case "SalaryToDate": result = true; break;
                case "IsClosed": result = true; break;
                case "IsActivated": result = true; break;
                case "YearQID_Name": result = true; break;
                case "iLangYearQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptContact(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "ID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "FirstName": result = true; break;
                case "SecondName": result = true; break;
                case "ThirdName": result = true; break;
                case "FourthName": result = true; break;
                case "FamilyName": result = true; break;
                case "Title": result = true; break;
                case "FullName": result = true; break;
                case "Nickname": result = true; break;
                case "BirthDate": result = true; break;
                case "BirthZoneQID": result = true; break;
                case "PlaceOfBirth": result = true; break;
                case "Gender": result = true; break;
                case "MaritalQID": result = true; break;
                case "NumberOfDependents": result = true; break;
                case "ReligionQID": result = true; break;
                case "NationalityQID": result = true; break;
                case "MilitaryQID": result = true; break;
                case "SocialInsuranceNo": result = true; break;
                case "TaxRegistrationCode": result = true; break;
                case "TaxSalesRegistrationCode": result = true; break;
                case "CommercialRegisterationNO": result = true; break;
                case "CommercialRegisterationDate": result = true; break;
                case "EstablishedDate": result = true; break;
                case "SiteURL": result = true; break;
                case "LogoURL": result = true; break;
                case "BusinessQID": result = true; break;
                case "National": result = true; break;
                case "Passport": result = true; break;
                case "DriverLicense": result = true; break;
                case "BloodGroupQID": result = true; break;
                case "JobQID": result = true; break;
                case "SecondNationalityQID": result = true; break;
                case "ZoneQID": result = true; break;
                case "ClassQID": result = true; break;
                case "CategoryQID": result = true; break;
                case "DivisionQID": result = true; break;
                case "SectorQID": result = true; break;
                case "SectionQID": result = true; break;
                case "GroupQID": result = true; break;
                case "TemplateQID": result = true; break;
                case "RepQID": result = true; break;
                case "ImageURL": result = true; break;
                case "Active": result = true; break;
                case "UserName": result = true; break;
                case "Notes": result = true; break;
                case "iAccountQID": result = true; break;
                case "MilitaryQID_Name": result = true; break;
                case "MaritalQID_Name": result = true; break;
                case "ReligionQID_Name": result = true; break;
                case "BusinessQID_Name": result = true; break;
                case "BloodGroupQID_Name": result = true; break;
                case "JobQID_Name": result = true; break;
                case "ClassQID_Name": result = true; break;
                case "CategoryQID_Name": result = true; break;
                case "DivisionQID_Name": result = true; break;
                case "SectorQID_Name": result = true; break;
                case "SectionQID_Name": result = true; break;
                case "GroupQID_Name": result = true; break;
                case "TemplateQID_Name": result = true; break;
                case "RepQID_Name": result = true; break;
                case "BirthZoneQID_Name": result = true; break;
                case "ZoneQID_Name": result = true; break;
                case "NationalityQID_Name": result = true; break;
                case "SecondNationalityQID_Name": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                default: result = false; break;
            }
            return result;
        }
    }
}
