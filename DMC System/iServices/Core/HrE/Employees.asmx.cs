using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.HrE
{
    /// <summary>
    /// Summary description for Employees
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Employees : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Employees()
        {
            languages = new iCore.Settings.Languages(Hallmark);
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

            System.Guid? ContactQID = null;
            if (Data[1].Length != 0)
                ContactQID = new Guid(Data[1]);

            System.Guid? JobQID = null;
            if (Data[2].Length != 0)
                JobQID = new Guid(Data[2]);

            System.Guid? LocationQID = null;
            if (Data[3].Length != 0)
                LocationQID = new Guid(Data[3]);

            System.Guid? DepartmentQID = null;
            if (Data[4].Length != 0)
                DepartmentQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);

            System.Guid? ClassQID = null;
            if (Data[6].Length != 0)
                ClassQID = new Guid(Data[6]);

            System.Guid? CategoryQID = null;
            if (Data[7].Length != 0)
                CategoryQID = new Guid(Data[7]);

            System.Guid? DivisionQID = null;
            if (Data[8].Length != 0)
                DivisionQID = new Guid(Data[8]);

            System.Guid? SectorQID = null;
            if (Data[9].Length != 0)
                SectorQID = new Guid(Data[9]);

            System.Guid? SectionQID = null;
            if (Data[10].Length != 0)
                SectionQID = new Guid(Data[10]);

            System.Guid? GroupQID = null;
            if (Data[11].Length != 0)
                GroupQID = new Guid(Data[11]);

            //System.Guid? iAccountQID = null;
            //if (Data[4].Length != 0)
            //    iAccountQID = new Guid(Data[4]);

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

            iCore.HrE.iHrE_Employees employees = new iCore.HrE.iHrE_Employees(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = employees.GetOrigin(
                                                iQID,
                                                ContactQID,
                                                JobQID,
                                                LocationQID,
                                                DepartmentQID,
                                                CurrencyQID,
                                                ClassQID,
                                                CategoryQID,
                                                DivisionQID,
                                                SectorQID,
                                                SectionQID,
                                                GroupQID);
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

            System.Guid? ContactQID = null;
            if (Data[1].Length != 0)
                ContactQID = new Guid(Data[1]);

            System.Guid? JobQID = null;
            if (Data[2].Length != 0)
                JobQID = new Guid(Data[2]);

            System.Guid? LocationQID = null;
            if (Data[3].Length != 0)
                LocationQID = new Guid(Data[3]);

            System.Guid? DepartmentQID = null;
            if (Data[4].Length != 0)
                DepartmentQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);

            System.Guid? ClassQID = null;
            if (Data[6].Length != 0)
                ClassQID = new Guid(Data[6]);

            System.Guid? CategoryQID = null;
            if (Data[7].Length != 0)
                CategoryQID = new Guid(Data[7]);

            System.Guid? DivisionQID = null;
            if (Data[8].Length != 0)
                DivisionQID = new Guid(Data[8]);

            System.Guid? SectorQID = null;
            if (Data[9].Length != 0)
                SectorQID = new Guid(Data[9]);

            System.Guid? SectionQID = null;
            if (Data[10].Length != 0)
                SectionQID = new Guid(Data[10]);

            System.Guid? GroupQID = null;
            if (Data[11].Length != 0)
                GroupQID = new Guid(Data[11]);

            //System.Guid? iAccountQID = null;
            //if (Data[4].Length != 0)
            //    iAccountQID = new Guid(Data[4]);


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

            iCore.HrE.iHrE_Employees departments = new iCore.HrE.iHrE_Employees(Hallmark);

            string iMessageText = "";

            try
            {
                departments.GetView(iQID,
                                    ContactQID,
                                    JobQID,
                                    LocationQID,
                                    DepartmentQID,
                                    CurrencyQID,
                                    ClassQID,
                                    CategoryQID,
                                    DivisionQID,
                                    SectorQID,
                                    SectionQID,
                                    GroupQID);
                iMessageText = "Number of effected rows is " + departments.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in departments.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in departments.Columns)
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
        public string iHrE_Employees_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? ContactQID = null;
            if (Data[1].Length != 0)
                ContactQID = new Guid(Data[1]);

            System.Guid? JobQID = null;
            if (Data[2].Length != 0)
                JobQID = new Guid(Data[2]);

            System.Guid? LocationQID = null;
            if (Data[3].Length != 0)
                LocationQID = new Guid(Data[3]);

            System.Guid? DepartmentQID = null;
            if (Data[4].Length != 0)
                DepartmentQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);

            System.Guid? ClassQID = null;
            if (Data[6].Length != 0)
                ClassQID = new Guid(Data[6]);

            System.Guid? CategoryQID = null;
            if (Data[7].Length != 0)
                CategoryQID = new Guid(Data[7]);

            System.Guid? DivisionQID = null;
            if (Data[8].Length != 0)
                DivisionQID = new Guid(Data[8]);

            System.Guid? SectorQID = null;
            if (Data[9].Length != 0)
                SectorQID = new Guid(Data[9]);

            System.Guid? SectionQID = null;
            if (Data[10].Length != 0)
                SectionQID = new Guid(Data[10]);

            System.Guid? GroupQID = null;
            if (Data[11].Length != 0)
                GroupQID = new Guid(Data[11]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[12].Length != 0)
                Top = Data[12];

            System.String Where = null;
            if (Data[13].Length != 0)
                Where = Data[13];


            System.String Keyword = null;
            if (Data[14].Length != 0)
                Keyword = Data[14];


            System.String Order = null;
            if (Data[15].Length != 0)
                Order = Data[15];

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

            iCore.HrE.iHrE_Employees employees = new iCore.HrE.iHrE_Employees(Hallmark);

            #region Employees
            try
            {
                #region iHrE_Employees_Sp_Qry  
                employees.iHrE_Employees_Sp_Qry(
                                                ref iAffectedRowsNo,
                                                iSession,
                                                iLang,
                                                ref iProcess,
                                                iQID,
                                                ContactQID,
                                                JobQID,
                                                LocationQID,
                                                DepartmentQID,
                                                CurrencyQID,
                                                ClassQID,
                                                CategoryQID,
                                                DivisionQID,
                                                SectorQID,
                                                SectionQID,
                                                GroupQID,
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
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in employees.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in employees.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion

            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iHrE_Employees_Fn_Count  
                TotalRecordsNo = employees.iHrE_Employees_Fn_Count(null);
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
                #region iHrE_Employees_Sp_Qry_Count  
                employees.iHrE_Employees_Sp_Qry_Count(
                                                ref iAffectedRowsNo,
                                                iSession,
                                                iLang,
                                                ref iProcess,
                                                iQID,
                                                ContactQID,
                                                JobQID,
                                                LocationQID,
                                                DepartmentQID,
                                                CurrencyQID,
                                                ClassQID,
                                                CategoryQID,
                                                DivisionQID,
                                                SectorQID,
                                                SectionQID,
                                                GroupQID,
                                                //iAccountQID,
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
        public string iHrE_CurrenEmployee_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? ContactQID = null;
            if (Data[1].Length != 0)
                ContactQID = new Guid(Data[1]);

            System.Guid? JobQID = null;
            if (Data[2].Length != 0)
                JobQID = new Guid(Data[2]);

            System.Guid? LocationQID = null;
            if (Data[3].Length != 0)
                LocationQID = new Guid(Data[3]);

            System.Guid? DepartmentQID = null;
            if (Data[4].Length != 0)
                DepartmentQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);

            System.Guid? ClassQID = null;
            if (Data[6].Length != 0)
                ClassQID = new Guid(Data[6]);

            System.Guid? CategoryQID = null;
            if (Data[7].Length != 0)
                CategoryQID = new Guid(Data[7]);

            System.Guid? DivisionQID = null;
            if (Data[8].Length != 0)
                DivisionQID = new Guid(Data[8]);

            System.Guid? SectorQID = null;
            if (Data[9].Length != 0)
                SectorQID = new Guid(Data[9]);

            System.Guid? SectionQID = null;
            if (Data[10].Length != 0)
                SectionQID = new Guid(Data[10]);

            System.Guid? GroupQID = null;
            if (Data[11].Length != 0)
                GroupQID = new Guid(Data[11]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[12].Length != 0)
                Top = Data[12];

            System.String Where = null;
            if (Data[13].Length != 0)
                Where = Data[13];


            System.String Keyword = null;
            if (Data[14].Length != 0)
                Keyword = Data[14];


            System.String Order = null;
            if (Data[15].Length != 0)
                Order = Data[15];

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

            iCore.HrE.iHrE_Employees employees = new iCore.HrE.iHrE_Employees(Hallmark);

            #region Employees
            try
            {
                #region iHrE_Employees_Sp_Qry  
                employees.iHrE_Employees_Sp_Qry(
                                                ref iAffectedRowsNo,
                                                iSession,
                                                iLang,
                                                ref iProcess,
                                                iQID,
                                                ContactQID,
                                                JobQID,
                                                LocationQID,
                                                DepartmentQID,
                                                CurrencyQID,
                                                ClassQID,
                                                CategoryQID,
                                                DivisionQID,
                                                SectorQID,
                                                SectionQID,
                                                GroupQID,
                                                iAccountQID,
                                                iUser,
                                                ref iMessage,
                                                ref iMessageText,
                                                Top,
                                                 "[ContactQID] IN (SELECT [iQID] FROM [iCnt].[Contacts] WHERE [UserName] like '" + UserName + "')",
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
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in employees.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in employees.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion

            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iHrE_Employees_Fn_Count  
                TotalRecordsNo = employees.iHrE_Employees_Fn_Count(null);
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
                #region iHrE_Employees_Sp_Qry_Count  
                employees.iHrE_Employees_Sp_Qry_Count(
                                                ref iAffectedRowsNo,
                                                iSession,
                                                iLang,
                                                ref iProcess,
                                                iQID,
                                                ContactQID,
                                                JobQID,
                                                LocationQID,
                                                DepartmentQID,
                                                CurrencyQID,
                                                ClassQID,
                                                CategoryQID,
                                                DivisionQID,
                                                SectorQID,
                                                SectionQID,
                                                GroupQID,
                                                //iAccountQID,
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
        public string iHrE_Employees_Sp_Ins(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[1] != null && Data[1].Length != 0)
                iUID = Data[1];

            System.Guid? ContactQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                ContactQID = new Guid(Data[2]);

            System.Guid? JobQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                JobQID = new Guid(Data[3]);

            System.Guid? LocationQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                LocationQID = new Guid(Data[4]);

            System.Guid? DepartmentQID = null;
            if (Data[5].Length != 0 && Data[5].Length != 0)
                DepartmentQID = new Guid(Data[5]);

            System.Guid? CurrencyQID = null;
            if (Data[6].Length != 0 && Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);

            System.Guid? ClassQID = null;
            if (Data[7].Length != 0 && Data[7].Length != 0)
                ClassQID = new Guid(Data[7]);

            System.Guid? CategoryQID = null;
            if (Data[8].Length != 0 && Data[8].Length != 0)
                CategoryQID = new Guid(Data[8]);

            System.Guid? DivisionQID = null;
            if (Data[9].Length != 0 && Data[9].Length != 0)
                DivisionQID = new Guid(Data[9]);

            System.Guid? SectorQID = null;
            if (Data[10].Length != 0 && Data[10].Length != 0)
                SectorQID = new Guid(Data[10]);

            System.Guid? SectionQID = null;
            if (Data[11].Length != 0 && Data[11].Length != 0)
                SectionQID = new Guid(Data[11]);

            System.Guid? GroupQID = null;
            if (Data[12].Length != 0 && Data[12].Length != 0)
                GroupQID = new Guid(Data[12]);

            System.DateTime? Join = null;
            if (Data[13] != null && Data[13].Length != 0)
                Join = Convert.ToDateTime(Data[13]);

            System.DateTime? Hiring = null;
            if (Data[14] != null && Data[14].Length != 0)
                Hiring = Convert.ToDateTime(Data[14]);

            System.Boolean? Working = null;
            if (Data[15] != null && Data[15].Length != 0)
                Working = Convert.ToBoolean(Data[15]);


            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrE-Employees";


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

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.HrE.iHrE_Employees employees = new iCore.HrE.iHrE_Employees(Hallmark);


            try
            {
                #region iHrE_Employees_Sp_Ins
                employees.iHrE_Employees_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   ref iQID,
                   iUID,
                   ContactQID,
                   JobQID,
                   LocationQID,
                   DepartmentQID,
                   CurrencyQID,
                   ClassQID,
                   CategoryQID,
                   DivisionQID,
                   SectorQID,
                   SectionQID,
                   GroupQID,
                   Join,
                   Hiring,
                   Working,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + employees.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetEmployees(iQID);
            result += "\n}";
            return result;

        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iHrE_Employees_Sp_Upd(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? iQIDOld = null;
            if (Data[1].Length != 0)
                iQIDOld = new Guid(Data[1]);

            System.String iUID = null;
            if (Data[2] != null && Data[2].Length != 0)
                iUID = Data[2];

            System.Guid? ContactQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                ContactQID = new Guid(Data[3]);

            System.Guid? JobQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                JobQID = new Guid(Data[4]);

            System.Guid? LocationQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                LocationQID = new Guid(Data[5]);

            System.Guid? DepartmentQID = null;
            if (Data[6].Length != 0 && Data[6].Length != 0)
                DepartmentQID = new Guid(Data[6]);

            System.Guid? CurrencyQID = null;
            if (Data[7].Length != 0 && Data[7].Length != 0)
                CurrencyQID = new Guid(Data[7]);

            System.Guid? ClassQID = null;
            if (Data[8].Length != 0 && Data[8].Length != 0)
                ClassQID = new Guid(Data[8]);

            System.Guid? CategoryQID = null;
            if (Data[9].Length != 0 && Data[9].Length != 0)
                CategoryQID = new Guid(Data[9]);

            System.Guid? DivisionQID = null;
            if (Data[10].Length != 0 && Data[10].Length != 0)
                DivisionQID = new Guid(Data[10]);

            System.Guid? SectorQID = null;
            if (Data[11].Length != 0 && Data[11].Length != 0)
                SectorQID = new Guid(Data[11]);

            System.Guid? SectionQID = null;
            if (Data[12].Length != 0 && Data[12].Length != 0)
                SectionQID = new Guid(Data[12]);

            System.Guid? GroupQID = null;
            if (Data[13].Length != 0 && Data[13].Length != 0)
                GroupQID = new Guid(Data[13]);

            System.DateTime? Join = null;
            if (Data[14] != null && Data[14].Length != 0)
                Join = Convert.ToDateTime(Data[14]);

            System.DateTime? Hiring = null;
            if (Data[15] != null && Data[15].Length != 0)
                Hiring = Convert.ToDateTime(Data[15]);

            System.Boolean? Working = null;
            if (Data[16] != null && Data[16].Length != 0)
                Working = Convert.ToBoolean(Data[16]);

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iHrE-Employees";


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

            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.HrE.iHrE_Employees employees = new iCore.HrE.iHrE_Employees(Hallmark);


            try
            {
                #region iHrE_Employees_Sp_Upd
                employees.iHrE_Employees_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   iQID,
                   iQIDOld,
                   iUID,
                   ContactQID,
                   JobQID,
                   LocationQID,
                   DepartmentQID,
                   CurrencyQID,
                   ClassQID,
                   CategoryQID,
                   DivisionQID,
                   SectorQID,
                   SectionQID,
                   GroupQID,
                   Join,
                   Hiring,
                   Working,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + employees.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in employees.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in employees.Columns)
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
        public string iHrE_Employees_Sp_Del(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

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

            iCore.HrE.iHrE_Employees employees = new iCore.HrE.iHrE_Employees(Hallmark);


            try
            {
                employees.iHrE_Employees_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 iQID,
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

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }

        string GetEmployees(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? ContactQID = null;
            System.Guid? JobQID = null;
            System.Guid? LocationQID = null;
            System.Guid? DepartmentQID = null;
            System.Guid? CurrencyQID = null;
            System.Guid? ClassQID = null;
            System.Guid? CategoryQID = null;
            System.Guid? DivisionQID = null;
            System.Guid? SectorQID = null;
            System.Guid? SectionQID = null;
            System.Guid? GroupQID = null;
            System.Guid? iAccountQID = null; 
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = "Top 1";
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HrE.iHrE_Employees employees = new iCore.HrE.iHrE_Employees(Hallmark);
            #region GetEmployees
            employees.iHrE_Employees_Sp_Qry(
                                                ref iAffectedRowsNo,
                                                iSession,
                                                iLang,
                                                ref iProcess,
                                                iQID,
                                                ContactQID,
                                                JobQID,
                                                LocationQID,
                                                DepartmentQID,
                                                CurrencyQID,
                                                ClassQID,
                                                CategoryQID,
                                                DivisionQID,
                                                SectorQID,
                                                SectionQID,
                                                GroupQID,
                                                iAccountQID,
                                                iUser,
                                                ref iMessage,
                                                ref iMessageText,
                                                Top,
                                                Where,
                                                Keyword,
                                                Order);
            #endregion
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in employees.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in employees.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "ContactQID": result = true; break;
                case "JobQID": result = true; break;
                case "LocationQID": result = true; break;
                case "DepartmentQID": result = true; break;
                case "CurrencyQID": result = true; break;
                case "ClassQID": result = true; break;
                case "CategoryQID": result = true; break;
                case "DivisionQID": result = true; break;
                case "SectorQID": result = true; break;
                case "SectionQID": result = true; break;
                case "GroupQID": result = true; break;
                case "Join": result = true; break;
                case "Hiring": result = true; break;
                case "Working": result = true; break;
                case "iAccountQID": result = true; break;
                case "ContactQID_Name": result = true; break;
                case "JobQID_Name": result = true; break;
                case "LocationQID_Name": result = true; break;
                case "DepartmentQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "ClassQID_Name": result = true; break;
                case "CategoryQID_Name": result = true; break;
                case "DivisionQID_Name": result = true; break;
                case "SectorQID_Name": result = true; break;
                case "SectionQID_Name": result = true; break;
                case "GroupQID_Name": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "ManagerQID": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptLocalizations(string name)
        {
            bool result = false;
            switch (name)
            {
                //case "iQID": result = true; break;
                //case "LanguageCultureQID": result = true; break;
                //case "ObjectID": result = false; break;
                //case "Key1St": result = true; break;
                //case "Key2Nd": result = true; break;
                //case "Key3Rd": result = true; break;
                //case "Key4Th": result = true; break;
                //case "KeyOther": result = true; break;
                case "ColumnName": result = true; break;
                case "DataText": result = true; break;
                //case "LanguageCultureQID_Name": result = true; break;
                case "LanguageCultureQID_iUID": result = true; break;
                //case "iAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }
    }
}
