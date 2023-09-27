using System;
using System.Collections.Generic;
using System.Text;
using System.Data;
using System.Data.SqlClient;
using iCore.DB;
using iCore.DB.SqlServer;




namespace DMC_System.iCode
{
    public class Membership : DataTable
    {
        public string iConnection;
        public iConnection iconnection;
        public SqlConnection _SqlConnection;

        public Membership()
        {
            iconnection = new iConnection();
            iConnection = iconnection.GetConnectionString("AuthenticationCn");
        }

        public Membership(string Hallmark)
        {
            iconnection = new iConnection(Hallmark);
            iConnection = iconnection.GetConnectionString("AuthenticationCn");
            _SqlConnection = new SqlConnection(iConnection);
        }

        public Membership(string Hallmark, string ConnectionName)
        {
            iconnection = new iConnection(Hallmark);
            iConnection = iconnection.GetConnectionString(ConnectionName);
            _SqlConnection = new SqlConnection(iConnection);
        }


        public void IsLockedOut_Upd(System.Boolean? IsLockedOut, System.String UserName)
        {
            SqlConnection connection = new SqlConnection(this.iConnection);
            string CmdText = "UPDATE [dbo].[aspnet_Membership]\n";
            CmdText += "SET [IsLockedOut] = @IsLockedOut\n";
            CmdText += "FROM [dbo].[aspnet_Users] U INNER JOIN [dbo].[aspnet_Membership] M ON U.[UserId] = M.[UserId]\n";
            CmdText += "WHERE [UserName] = @UserName";
            SqlCommand command = new SqlCommand(CmdText);
            command.Connection = connection;

            command.Parameters.Add("IsLockedOut", SqlDbType.Bit);
            command.Parameters["IsLockedOut"].Value = IsLockedOut;

            command.Parameters.Add("UserName", SqlDbType.NVarChar, 128);
            command.Parameters["UserName"].Value = UserName;

            connection.Open();
            command.ExecuteNonQuery();
            connection.Close();
        }

    }
}